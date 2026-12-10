import { useState } from "react";
import "../styles/store.css";

export default function Product({ id, title, price, image, onSelect }) {
  const [inputValue, setInputValue] = useState("1");

  const quantity = Number(inputValue);
  const isValid =
    inputValue !== "" && Number.isInteger(quantity) && quantity >= 1;

  function handleChange(e) {
    setInputValue(e.target.value);
  }

  function handleBlur() {
    if (!isValid) setInputValue("1");
  }

  function handleClick() {
    if (!isValid) return;
    onSelect({ id, title, price, quantity, image });
    setInputValue("1");
  }

  return (
    <div className="card">
      <p>{title}</p>
      <img src={image} alt={title} />
      <div>
        <p>{price}$</p>
        <label>
          <input
            type="number"
            name="quantity"
            min="1"
            step="1"
            value={inputValue}
            onChange={handleChange}
            onBlur={handleBlur}
          />
        </label>
        <button onClick={handleClick}>Add to cart</button>
      </div>
    </div>
  );
}
