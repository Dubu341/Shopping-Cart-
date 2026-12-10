import "./styles/App.css";
import { Outlet, NavLink } from "react-router";
import { useState, useEffect } from "react";
import getProducts from "./components/getProducts";
import { ShoppingBagIcon } from "@heroicons/react/24/solid";
const App = () => {
  const [cart, setCart] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const cartLength = cart.length;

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
        <h1>A STORE!</h1>
        <ul>
          <li>
            <NavLink className="tab" to="/">
              Homepage
            </NavLink>
          </li>
          <li>
            <NavLink className="tab" to="/store">
              Store
            </NavLink>
          </li>
        </ul>
        <NavLink
          className="cart tab"
          to="/cart"
          aria-label={`Cart, ${cartLength} ${cartLength === 1 ? "item" : "items"}`}
        >
          <ShoppingBagIcon className="icon" aria-hidden="true" />
          <span className="cart-count">{cartLength}</span>
        </NavLink>
      </nav>
      <Outlet context={{ cart, setCart, products, loading, error }} />
    </>
  );
};

export default App;
