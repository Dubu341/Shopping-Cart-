import { useEffect, useState } from "react";
import getProducts from "./components/getProducts";
import "./styles/store.css";

export default function Store({ onSelect }) {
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

  return (
    <>
      {loading && <p>Loading</p>}
      {error && <p>{error}</p>}
      {products.map(({ id, title, image, price }) => {
        return (
          <div className="card" key={id}>
            <p>{title}</p>
            <p>{price}$</p>
            <img src={image} alt={title} />
            <button onClick={() => onSelect({ id, title, price })}>
              Add to cart
            </button>
          </div>
        );
      })}
    </>
  );
}
