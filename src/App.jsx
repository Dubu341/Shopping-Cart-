import "./styles/App.css";
import { Outlet } from "react-router";
import { useState } from "react";
import { Link } from "react-router";
import { useEffect } from "react";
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
  return (
    <>
      <nav>
        <Link to="/">Homepage</Link>
        <Link to="/store">Store </Link>
        <Link to="/cart">Cart</Link>
      </nav>
      <Outlet context={{ cart, setCart, products, loading, error }} />
    </>
  );
};

export default App;
