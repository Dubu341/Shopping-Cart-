export default function CartProduct({
  id,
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
      <button onClick={() => decrement(id)}>minus</button>
      <p>{quantity}</p>
      <button onClick={() => increment(id)}>plus</button>
      <p>{totalPrice.toFixed(2)}$</p>
      <button onClick={() => deleteProduct(id)}>delete</button>
    </div>
  );
}
