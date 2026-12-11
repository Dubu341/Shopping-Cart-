import { describe, it, expect, beforeEach } from "vitest";
import changeQuantity from "../components/changeQuantity";

let cart;

beforeEach(() => {
  cart = [
    { id: 0, title: "hat", price: 30, quantity: 1 },
    { id: 1, title: "bag", price: 50, quantity: 1 },
    { id: 2, title: "spoon", price: 10, quantity: 3 },
  ];
});

describe("changeQuantity", () => {
  it("sets the quantity of the matching product", () => {
    const result = changeQuantity(cart, 2, 5);
    expect(result.find((item) => item.id === 2).quantity).toBe(5);
  });

  it("keeps the other fields of the changed product", () => {
    const result = changeQuantity(cart, 2, 5);
    expect(result.find((item) => item.id === 2)).toEqual({
      ...cart[2],
      quantity: 5,
    });
  });

  it("leaves other products untouched", () => {
    const result = changeQuantity(cart, 1, 5);
    expect(result.find((item) => item.id === 0)).toEqual(cart[0]);
    expect(result.find((item) => item.id === 2)).toEqual(cart[2]);
  });

  it("does not change the cart when the id isn't in it", () => {
    const result = changeQuantity(cart, 222, 5);
    expect(result).toEqual(cart);
  });

  it("does not mutate the original cart", () => {
    const snapshot = structuredClone(cart);
    changeQuantity(cart, 2, 5);
    expect(cart).toEqual(snapshot);
  });
});