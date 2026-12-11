import { describe, it, expect, beforeEach } from "vitest";
import decrement from "../components/decrement.jsx";

let cart;

beforeEach(() => {
  cart = [
    { id: 0, title: "hat", price: 30, quantity: 1 },
    { id: 1, title: "bag", price: 50, quantity: 1 },
    { id: 2, title: "spoon", price: 10, quantity: 3 },
  ];
});

describe("decrement", () => {
  it("subtracts one from the quantity of the product", () => {
    const result = decrement(cart, 2);
    expect(result.find((item) => item.id === 2).quantity).toBe(2);
  });

  it("deletes the product if its quantity is 1", () => {
    const result = decrement(cart, 1);
    expect(result.length).toBe(2);
    expect(result.some((item) => item.id === 1)).toBe(false);
  });

  it("leaves other products untouched when subtracting", () => {
    const result = decrement(cart, 2);
    expect(result.find((item) => item.id === 0)).toEqual(cart[0]);
    expect(result.find((item) => item.id === 1)).toEqual(cart[1]);
  });

  it("does not change the cart when id isn't in it", () => {
    const result = decrement(cart, 222);
    expect(result).toEqual(cart);
  });

  it("does not mutate the original array when subtracting", () => {
    const snapshot = structuredClone(cart);
    decrement(cart, 2);
    expect(cart).toEqual(snapshot);
  });

  it("does not mutate the original cart when deleting", () => {
    const snapshot = structuredClone(cart);
    decrement(cart, 1);
    expect(cart).toEqual(snapshot);
  });
});
