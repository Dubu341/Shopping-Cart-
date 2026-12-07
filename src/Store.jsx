import "./styles/store.css";
import Product from "./components/storeProduct";

export default function Store({ products, loading, error, onSelect }) {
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
            onSelect={onSelect}
          />
        );
      })}
    </>
  );
}
