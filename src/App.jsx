import "./styles/App.css";
import Store from "./Store";
import { useState, useEffect } from "react";
import getProducts from "./components/getProducts";
const App = () => {
  const [cart, setCart] = useState([]);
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
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      } else {
        return prev.concat({ ...product, quantity: 1 })
      }
    });
  }
  console.log(cart);

  return (
    <>
      <Store
        products={products}
        loading={loading}
        error={error}
        onSelect={handleClick}
      />
    </>
  );
};

export default App;
