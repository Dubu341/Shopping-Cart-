import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi, beforeEach } from "vitest";
import App from "../App";
import getProducts from "../components/getProducts";

vi.mock("../components/getProducts", () => ({ default: vi.fn() }));

vi.mock("react-router", () => ({
  NavLink: ({ to, children, ...props }) => (
    <a href={to} {...props}>
      {children}
    </a>
  ),
  Outlet: ({ context }) => (
    <div>
      <output data-testid="context">
        {JSON.stringify({
          products: context.products,
          loading: context.loading,
          error: context.error,
        })}
      </output>
      <button
        onClick={() =>
          context.setCart((prev) => [...prev, { id: prev.length + 1 }])
        }
      >
        Add test item
      </button>
    </div>
  ),
}));

beforeEach(() => {
  vi.clearAllMocks();
});

function setup() {
  const user = userEvent.setup();
  render(<App />);

  return {
    user,
    getContext: () => JSON.parse(screen.getByTestId("context").textContent),
  };
}

const mockProducts = [
  { id: 1, title: "Backpack", price: 12.5, image: "backpack.jpg" },
  { id: 2, title: "Hat", price: 8, image: "hat.jpg" },
];

describe("App", () => {
  describe("fetching products", () => {
    it("calls getProducts once with the store API url", async () => {
      getProducts.mockResolvedValue(mockProducts);
      const { getContext } = setup();

      await waitFor(() => expect(getContext().loading).toBe(false));

      expect(getProducts).toHaveBeenCalledTimes(1);
      expect(getProducts).toHaveBeenCalledWith(
        "https://fakestoreapi.com/products",
      );
    });

    it("is loading until the request settles", () => {
      getProducts.mockReturnValue(new Promise(() => {}));
      const { getContext } = setup();

      expect(getContext().loading).toBe(true);
    });

    it("passes the products down on success", async () => {
      getProducts.mockResolvedValue(mockProducts);
      const { getContext } = setup();

      await waitFor(() => expect(getContext().loading).toBe(false));

      expect(getContext().products).toEqual(mockProducts);
      expect(getContext().error).toBeNull();
    });

    it("passes the error message down on failure", async () => {
      getProducts.mockRejectedValue(new Error("HTTP error:status 500"));
      const { getContext } = setup();

      await waitFor(() => expect(getContext().loading).toBe(false));

      expect(getContext().error).toBe("HTTP error:status 500");
      expect(getContext().products).toEqual([]);
    });
  });

  describe("cart badge", () => {
    it("starts empty", () => {
      getProducts.mockReturnValue(new Promise(() => {}));
      setup();

      expect(
        screen.getByRole("link", { name: "Cart, 0 items" }),
      ).toBeInTheDocument();
      expect(screen.getByText("0")).toBeInTheDocument();
    });

    it("updates the count and uses singular/plural correctly", async () => {
      getProducts.mockReturnValue(new Promise(() => {}));
      const { user } = setup();
      const add = screen.getByRole("button", { name: "Add test item" });

      await user.click(add);
      expect(
        screen.getByRole("link", { name: "Cart, 1 item" }),
      ).toBeInTheDocument();

      await user.click(add);
      expect(
        screen.getByRole("link", { name: "Cart, 2 items" }),
      ).toBeInTheDocument();
    });
  });
});
