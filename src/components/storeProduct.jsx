import { useState } from "react";

export default function Product({ id, title, price, image, onSelect }) {
  const [quantity, setQuantity] = useState(1);
  function handleChange(e) {
    const quant = Number(e.target.value);
    if (quant >= 1 && Number.isInteger(quant)) setQuantity(quant); //state only accepts valid values so cant clear field with backspace maybe move the check up to add to cart handler? for future me to figure out!
  }
  return (
    <div className="card">
      <p>{title}</p>
      <p>{price}$</p>
      <img src={image} alt={title} />
      <input
        type="number"
        name="quantity"
        min="1"
        step="1"
        value={quantity}
        onChange={handleChange}
      />
      <button onClick={() => onSelect({ id, title, price, quantity })}>
        Add to cart
      </button>
    </div>
  );
}
