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
    <article className="product-card">
      <div className="product-image-wrap">
        <img className="product-image" src={image} alt={title} />
      </div>
      <div className="product-info">
        <h2 className="product-title">{title}</h2>
        <p className="product-price">${price}</p>
        {/* new Intl.NumberFormat('en-US', { 
  style: 'currency', 
  currency: 'USD' 
}).format(49.99); for futurerevision */}
      </div>
      <div className="product-actions">
        <label>
          <input
            aria-label="Quantity"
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
    </article>
  );
}
