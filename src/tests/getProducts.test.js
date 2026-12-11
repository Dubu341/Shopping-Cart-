import { afterEach, describe, expect, it, vi } from "vitest";
import getProducts from "../components/getProducts.js";

describe("getProducts", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("fetches products successfully from API", async () => {
    const url = "https://fakestoreapi.com/products";
    const mockProducts = [
      {
        id: 0,
        title: "hat",
        image: "randomlink.com",
        price: 200,
      },
    ];

    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: vi.fn().mockResolvedValue(mockProducts),
    });
    vi.stubGlobal("fetch", fetchMock);

    const data = await getProducts(url);
    expect(data).toEqual(mockProducts);
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(fetchMock).toHaveBeenCalledWith(url);
  });

  it("throws error when response is not OK", async () => {
    const url = "https://fakestoreapi.com/products";

    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(new Response(null, { status: 404 })),
    );

    await expect(getProducts(url)).rejects.toThrow(`404`);

    expect(fetch).toHaveBeenCalledTimes(1);
  });
});
