import { useEffect, useState } from "react";
import getProducts from "./components/getProducts";
import "./styles/store.css";

export default function Store() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  function handleClick() {}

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

  return (
    <>
      {loading && <p>Loading</p>}
      {error && <p>{error}</p>}
      {products.map(({ id, title, image }) => {
        return (
          <div key={id}>
            <p>{title}</p>
            <img src={image} alt={title} />
            <button onClick={handleClick}>Add to cart</button>
          </div>
        );
      })}
    </>
  );
}
