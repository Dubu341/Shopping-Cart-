import "./styles/store.css";
import Product from "./components/storeProduct";
import { useOutletContext } from "react-router";

export default function Store() {
  const { cart, setCart, products, loading, error } = useOutletContext();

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
    <div className="container">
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
    </div>
  );
}
