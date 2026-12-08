import "./styles/store.css";
import Product from "./components/storeProduct";
import getProducts from "./components/getProducts";
import { useState, useEffect } from "react";
import { useOutletContext } from "react-router";

export default function Store() {
  const [cart, setCart] = useOutletContext();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchProducts() {
      try {
        const data = await getProducts("https://fakestoreapi.com/products");
        setProducts(data);
        setError(null);
      } catch (err) {
        setError(err.message);
        setProducts([]);
      } finally {
        setLoading(false);
      }
    }
    fetchProducts();
  }, []);

  function handleClick(product) {
    setCart((prev) => {
      if (prev.some((item) => item.id === product.id)) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + product.quantity }
            : item,
        );
      } else {
        return prev.concat(product);
      }
    });
  }
  console.log(cart);
  return (
    <>
      {loading && <p>Loading</p>}
      {error && <p>{error}</p>}
      {products.map(({ id, title, image, price }) => {
        return (
          <Product
            key={id}
            id={id}
            title={title}
            image={image}
            price={price}
            onSelect={handleClick}
          />
        );
      })}
    </>
  );
}
