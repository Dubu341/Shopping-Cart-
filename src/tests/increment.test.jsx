import { describe, it, expect, beforeEach } from "vitest";
import increment from "../components/increment.jsx";

let cart;

beforeEach(() => {
  cart = [
    { id: 0, title: "hat", price: 30, quantity: 1 },
    { id: 1, title: "bag", price: 50, quantity: 1 },
    { id: 2, title: "spoon", price: 10, quantity: 3 },
  ];
});

describe("increment", () => {
  it("adds one to the quantity of the product", () => {
    const result = increment(cart, 2);
    expect(result.find((item) => item.id === 2).quantity).toBe(4);
  });

  it("leaves other products untouched when incrementing", () => {
    const result = increment(cart, 2);
    expect(result.find((item) => item.id === 0)).toEqual(cart[0]);
    expect(result.find((item) => item.id === 1)).toEqual(cart[1]);
  });

  it("does not change the cart when id isn't in it", () => {
    const result = increment(cart, 222);
    expect(result).toEqual(cart);
  });

  it("does not mutate the original array when incrementing", () => {
    const snapshot = structuredClone(cart);
    increment(cart, 2);
    expect(cart).toEqual(snapshot);
  });
});
