export default function CartProduct({
  title,
  price,
  quantity,
  image,
  increment,
  decrement,
  deleteProduct,
}) {
  const totalPrice = price * quantity;
  return (
    <div className="card">
      <img src={image} alt={title} />
      <p>{title}</p>
      <button onClick={decrement}>minus</button>
      <p>{quantity}</p>
      <button onClick={increment}>plus</button>
      <p>{totalPrice.toFixed(2)}$</p>
      <button onClick={deleteProduct}>delete</button>
    </div>
  );
}
