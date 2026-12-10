import { useState } from "react";

export default function CartProduct({
  id,
  title,
  price,
  quantity,
  image,
  increment,
  decrement,
  deleteProduct,
  setCart,
}) {
  const [inputValue, setInputValue] = useState(null);
  const totalPrice = price * quantity;

  function handleChange(e) {
    const input = e.target.value;
    setInputValue(input);

    const quant = Number(input);
    if (input !== "" && Number.isInteger(quant) && quant >= 1) {
      setCart((prev) =>
        prev.map((item) =>
          item.id === id ? { ...item, quantity: quant } : item,
        ),
      );
    }
  }

  return (
    <div className="card">
      <img src={image} alt={title} />
      <p>{title}</p>
      <button onClick={decrement}>minus</button>
      <input
        type="number"
        name="quantity"
        min="1"
        step="1"
        value={inputValue ?? quantity}
        onChange={handleChange}
        onBlur={() => setInputValue(null)}
      />
      <button onClick={increment}>plus</button>
      <p>{totalPrice.toFixed(2)}$</p>
      <button onClick={deleteProduct}>delete</button>
    </div>
  );
}
