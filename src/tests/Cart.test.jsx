import Cart from "../Cart";
import { useState } from "react";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi } from "vitest";

const { CartContext } = await vi.hoisted(async () => {
  const { createContext } = await import("react");
  return { CartContext: createContext(null) };
});

vi.mock("react-router", async () => {
  const { useContext } = await import("react");
  return {
    useOutletContext: () => useContext(CartContext),
    Link: ({ to, children, ...props }) => (
      <a href={to} {...props}>
        {children}
      </a>
    ),
  };
});

const defaultCart = [
  {
    id: 1,
    title: "Backpack",
    price: 12.5,
    quantity: 2,
    image: "backpack.jpg",
  },
  { id: 2, title: "Hat", price: 8, quantity: 3, image: "hat.jpg" },
];

function CartHarness({ initialCart }) {
  const [cart, setCart] = useState(initialCart);

  return (
    <CartContext.Provider value={{ cart, setCart }}>
      <Cart />
    </CartContext.Provider>
  );
}

function setup(initialCart = defaultCart) {
  const user = userEvent.setup();
  render(<CartHarness initialCart={initialCart} />);
  return { user };
}
function getRow(title) {
  return within(screen.getByText(title).closest("li"));
}

describe("Cart", () => {
  describe("empty state", () => {
    it("shows the empty message and a continue shopping link", () => {
      setup([]);

      expect(
        screen.getByRole("heading", { name: "Your cart is empty." }),
      ).toBeInTheDocument();
      expect(
        screen.getByRole("link", { name: "Continue shopping" }),
      ).toBeInTheDocument();
    });

    it("does not show the item list, total, or checkout button", () => {
      setup([]);

      expect(screen.queryByRole("list")).not.toBeInTheDocument();
      expect(screen.queryByText(/^Total:/)).not.toBeInTheDocument();
      expect(
        screen.queryByRole("button", { name: /check out/i }),
      ).not.toBeInTheDocument();
    });
  });

  describe("populated state", () => {
    it("renders one row per cart item", () => {
      setup();

      expect(screen.getAllByRole("listitem")).toHaveLength(2);
      expect(screen.getByText("Backpack")).toBeInTheDocument();
      expect(screen.getByText("Hat")).toBeInTheDocument();
    });

    it("shows the grand total with 2 decimals", () => {
      setup();

      expect(screen.getByText("Total: $49.00")).toBeInTheDocument();
    });
  });

  describe("wiring", () => {
    it("increases only that row's quantity and updates the total", async () => {
      const { user } = setup();

      await user.click(
        getRow("Backpack").getByRole("button", { name: /plus/i }),
      );

      expect(getRow("Backpack").getByLabelText("Quantity")).toHaveValue(3);
      expect(getRow("Hat").getByLabelText("Quantity")).toHaveValue(3);
      expect(getRow("Backpack").getByText("$37.50")).toBeInTheDocument();
      expect(screen.getByText("Total: $61.50")).toBeInTheDocument();
    });

    it("decreases only that row's quantity and updates the total", async () => {
      const { user } = setup();

      await user.click(getRow("Hat").getByRole("button", { name: /minus/i }));

      expect(getRow("Hat").getByLabelText("Quantity")).toHaveValue(2);
      expect(getRow("Backpack").getByLabelText("Quantity")).toHaveValue(2);
      expect(getRow("Hat").getByText("$16.00")).toBeInTheDocument();
      expect(screen.getByText("Total: $41.00")).toBeInTheDocument();
    });

    it("typing a quantity updates only that row and the total", async () => {
      const { user } = setup();
      const input = getRow("Hat").getByLabelText("Quantity");

      await user.clear(input);
      await user.type(input, "5");

      expect(input).toHaveValue(5);
      expect(getRow("Backpack").getByLabelText("Quantity")).toHaveValue(2);
      expect(getRow("Hat").getByText("$40.00")).toBeInTheDocument();
      expect(screen.getByText("Total: $65.00")).toBeInTheDocument();
    });

    it("removes only that item and updates the total", async () => {
      const { user } = setup();

      await user.click(screen.getByRole("button", { name: "Delete Backpack" }));

      expect(screen.queryByText("Backpack")).not.toBeInTheDocument();
      expect(screen.getByText("Hat")).toBeInTheDocument();
      expect(screen.getAllByRole("listitem")).toHaveLength(1);
      expect(screen.getByText("Total: $24.00")).toBeInTheDocument();
    });

    it("deleting the last item switches to the empty state", async () => {
      const { user } = setup([defaultCart[0]]);

      await user.click(screen.getByRole("button", { name: "Delete Backpack" }));

      expect(
        screen.getByRole("heading", { name: "Your cart is empty." }),
      ).toBeInTheDocument();
    });
  });
});
