import { render, screen, fireEvent } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi } from "vitest";
import CartProduct from "../components/cartProduct";

function setup(props = {}) {
  const handlers = {
    //mock handlers
    increment: vi.fn(),
    decrement: vi.fn(),
    deleteProduct: vi.fn(),
    changeQuantity: vi.fn(),
  };

  const user = userEvent.setup(); //create the user

  render(
    //render the component
    <CartProduct
      title="Backpack"
      price={12.5}
      quantity={3}
      image="backpack.jpg"
      {...handlers}
      {...props}
    />,
  );

  return { user, input: screen.getByLabelText("Quantity"), ...handlers }; //return what the tests need
}

describe("CartProduct", () => {
  describe("rendering", () => {
    it("shows the title and an image with the title as alt text", () => {
      setup();

      expect(screen.getByText("Backpack")).toBeInTheDocument();
      expect(screen.getByRole("img", { name: "Backpack" })).toHaveAttribute(
        "src",
        "backpack.jpg",
      );
    });

    it("shows the unit price", () => {
      setup();

      expect(screen.getByText("$12.5")).toBeInTheDocument();
    });

    it("shows the line total (price * quantity) with 2 decimals", () => {
      setup();

      expect(screen.getByText("$37.50")).toBeInTheDocument();
    });

    it("shows the quantity prop in the input by default", () => {
      const { input } = setup();

      expect(input).toHaveValue(3);
    });
  });

  describe("buttons", () => {
    it("calls increment when plus is clicked", async () => {
      const { user, increment, decrement } = setup();

      await user.click(screen.getByRole("button", { name: /plus/i }));

      expect(increment).toHaveBeenCalledTimes(1);
      expect(decrement).not.toHaveBeenCalled();
    });

    it("calls decrement when minus is clicked", async () => {
      const { user, increment, decrement } = setup();

      await user.click(screen.getByRole("button", { name: /minus/i }));

      expect(decrement).toHaveBeenCalledTimes(1);
      expect(increment).not.toHaveBeenCalled();
    });

    it("calls deleteProduct when the delete button is clicked", async () => {
      const { user, deleteProduct } = setup();

      await user.click(screen.getByRole("button", { name: "Delete Backpack" }));

      expect(deleteProduct).toHaveBeenCalledTimes(1);
    });
  });

  describe("quantity input", () => {
    it("calls changeQuantity with a number when a valid integer is typed", async () => {
      const { user, input, changeQuantity } = setup();

      await user.clear(input);
      await user.type(input, "12");

      expect(changeQuantity).toHaveBeenLastCalledWith(12);
      expect(changeQuantity).not.toHaveBeenCalledWith("12");
    });

    it("does not call changeQuantity when the field is cleared", async () => {
      const { user, input, changeQuantity } = setup();

      await user.clear(input);

      expect(changeQuantity).not.toHaveBeenCalled();
    });

    // fireEvent.change sets the whole value in one event. With user.type,
    // "2.5" would pass through "2" on the way, which is a valid quantity
    // and would trigger changeQuantity(2).
    it.each([
      ["zero", "0"],
      ["negative number", "-4"],
      ["a decimal", "2.5"],
    ])("does not call changeQuantity for %s", (_label, value) => {
      const { input, changeQuantity } = setup();

      fireEvent.change(input, { target: { value } });

      expect(changeQuantity).not.toHaveBeenCalled();
    });

    it("keeps showing what the user typed while the value is invalid", async () => {
      const { user, input } = setup();

      await user.clear(input);

      expect(input).toHaveValue(null); // empty, not snapped back to 3

      fireEvent.change(input, { target: { value: "0" } });

      expect(input).toHaveValue(0);
    });

    it("snaps back to the quantity prop on blur", async () => {
      const { user, input } = setup();

      await user.clear(input);
      expect(input).toHaveValue(null);

      await user.tab(); // moves focus away -> blur

      expect(input).toHaveValue(3);
    });
  });
});
