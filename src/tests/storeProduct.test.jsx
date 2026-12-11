import Product from "../components/storeProduct";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi } from "vitest";

function setup(props = {}) {
  const onSelect = vi.fn();
  const user = userEvent.setup();

  render(
    <Product
      id={7}
      title="Backpack"
      price={12.5}
      image="backpack.jpg"
      onSelect={onSelect}
      {...props}
    />,
  );

  return {
    user,
    onSelect,
    input: screen.getByLabelText("Quantity"),
    addButton: screen.getByRole("button", { name: /add to cart/i }),
  };
}

describe("Product", () => {
  describe("rendering", () => {
    it("shows the title, image, and price", () => {
      setup();

      expect(
        screen.getByRole("heading", { name: "Backpack" }),
      ).toBeInTheDocument();
      expect(screen.getByRole("img", { name: "Backpack" })).toHaveAttribute(
        "src",
        "backpack.jpg",
      );
      expect(screen.getByText("$12.5")).toBeInTheDocument();
    });

    it("starts with a quantity of 1", () => {
      const { input } = setup();

      expect(input).toHaveValue(1);
    });
  });

  describe("adding to cart", () => {
    it("calls onSelect with the product and default quantity", async () => {
      const { user, addButton, onSelect } = setup();

      await user.click(addButton);

      expect(onSelect).toHaveBeenCalledTimes(1);
      expect(onSelect).toHaveBeenCalledWith({
        id: 7,
        title: "Backpack",
        price: 12.5,
        image: "backpack.jpg",
        quantity: 1,
      });
    });
  });
});
