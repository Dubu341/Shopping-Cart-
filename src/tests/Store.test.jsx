import Store from "../Store";
import { useState } from "react";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi } from "vitest";

const { OutletContext } = await vi.hoisted(async () => {
  const { createContext } = await import("react");
  return { OutletContext: createContext(null) };
});

vi.mock("react-router", async () => {
  const { useContext } = await import("react");
  return {
    useOutletContext: () => useContext(OutletContext),
  };
});

const defaultProducts = [
  { id: 1, title: "Backpack", price: 12.5, image: "backpack.jpg" },
  { id: 2, title: "Hat", price: 8, image: "hat.jpg" },
];

function StoreHarness({ initialCart, products, loading, error }) {
  const [cart, setCart] = useState(initialCart);

  return (
    <OutletContext.Provider value={{ cart, setCart, products, loading, error }}>
      <Store />
      <output data-testid="cart">{JSON.stringify(cart)}</output>
    </OutletContext.Provider>
  );
}

function setup({
  cart = [],
  products = defaultProducts,
  loading = false,
  error = null,
} = {}) {
  const user = userEvent.setup();

  render(
    <StoreHarness
      initialCart={cart}
      products={products}
      loading={loading}
      error={error}
    />,
  );

  return {
    user,
    getCart: () => JSON.parse(screen.getByTestId("cart").textContent),
    getCard: (title) =>
      within(screen.getByRole("heading", { name: title }).closest("article")),
  };
}

describe("Store", () => {
  describe("rendering", () => {
    it("renders a card for each product", () => {
      setup();

      expect(
        screen.getByRole("heading", { name: "Backpack" }),
      ).toBeInTheDocument();
      expect(screen.getByRole("heading", { name: "Hat" })).toBeInTheDocument();
    });

    it("shows Loading only while loading", () => {
      setup({ loading: true });

      expect(screen.getByText("Loading")).toBeInTheDocument();
    });

    it("does not show Loading when not loading", () => {
      setup();

      expect(screen.queryByText("Loading")).not.toBeInTheDocument();
    });

    it("shows the error message when there is an error", () => {
      setup({ error: "Failed to fetch products" });

      expect(screen.getByText("Failed to fetch products")).toBeInTheDocument();
    });
  });

  describe("adding to the cart", () => {
    it("adds a new product with quantity 1 to an empty cart", async () => {
      const { user, getCart, getCard } = setup();

      await user.click(
        getCard("Backpack").getByRole("button", { name: /add to cart/i }),
      );

      expect(getCart()).toEqual([
        {
          id: 1,
          title: "Backpack",
          price: 12.5,
          image: "backpack.jpg",
          quantity: 1,
        },
      ]);
    });

    it("adds the product with the quantity typed in its card", async () => {
      const { user, getCart, getCard } = setup();
      const card = getCard("Hat");

      const input = card.getByRole("spinbutton");
      await user.clear(input);
      await user.type(input, "4");
      await user.click(card.getByRole("button", { name: /add to cart/i }));

      expect(getCart()).toEqual([
        { id: 2, title: "Hat", price: 8, image: "hat.jpg", quantity: 4 },
      ]);
    });

    it("adds the quantity to an existing entry instead of duplicating it", async () => {
      const { user, getCart, getCard } = setup({
        cart: [
          {
            id: 1,
            title: "Backpack",
            price: 12.5,
            image: "backpack.jpg",
            quantity: 2,
          },
        ],
      });
      const card = getCard("Backpack");

      const input = card.getByRole("spinbutton");
      await user.clear(input);
      await user.type(input, "3");
      await user.click(card.getByRole("button", { name: /add to cart/i }));

      expect(getCart()).toHaveLength(1);
      expect(getCart()[0]).toMatchObject({ id: 1, quantity: 5 });
    });

    it("leaves other cart items untouched", async () => {
      const hat = {
        id: 2,
        title: "Hat",
        price: 8,
        image: "hat.jpg",
        quantity: 3,
      };
      const { user, getCart, getCard } = setup({ cart: [hat] });

      await user.click(
        getCard("Backpack").getByRole("button", { name: /add to cart/i }),
      );

      expect(getCart()).toHaveLength(2);
      expect(getCart()).toContainEqual(hat);
      expect(getCart()).toContainEqual(
        expect.objectContaining({ id: 1, quantity: 1 }),
      );
    });
  });
});
