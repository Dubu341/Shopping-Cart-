import { useState } from "react";
import { MinusIcon, PlusIcon, TrashIcon } from "@heroicons/react/24/outline";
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
    <li className="cart-item">
      <div className="cart-item-product">
        <img className="cart-item-image" src={image} alt={title} />
        <div>
          <p className="cart-item-title">{title}</p>
          <p className="cart-item-price">${price}</p>
        </div>
      </div>
      <div className="cart-item-quantity">
        <div className="quantity-stepper">
          <button aria-label="Minus button" onClick={decrement}>
            <MinusIcon className="icon" />
          </button>
          <input
            type="number"
            name="quantity"
            min="1"
            step="1"
            value={inputValue ?? quantity}
            onChange={handleChange}
            onBlur={() => setInputValue(null)}
          />
          <button aria-label="Plus button" onClick={increment}>
            <PlusIcon className="icon" />
          </button>
        </div>
        <button
          className="cart-item-delete"
          aria-label={`Delete ${title}`}
          onClick={deleteProduct}
        >
          <TrashIcon className="icon" />
        </button>
      </div>
      <p className="cart-item-total">${totalPrice.toFixed(2)}</p>
    </li>
  );
}
