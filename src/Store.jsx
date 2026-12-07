import "./styles/store.css";

export default function Store({ products, loading, error, onSelect }) {
  return (
    <>
      {loading && <p>Loading</p>}
      {error && <p>{error}</p>}
      {products.map(({ id, title, image, price, }) => {
        return (
          <div className="card" key={id}>
            <p>{title}</p>
            <p>{price}$</p>
            <img src={image} alt={title} />
            <button onClick={() => onSelect({ id, title, price, })}>
              Add to cart
            </button>
          </div>
        );
      })}
    </>
  );
}
