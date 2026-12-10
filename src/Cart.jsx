import { useOutletContext } from "react-router";
import CartProduct from "./components/cartProduct";
import increment from "./components/increment";
import decrement from "./components/decrement";

export default function Cart() {
  const { cart, setCart } = useOutletContext();

  const totalPrice = cart.reduce(
    (acc, product) => acc + product.price * product.quantity,
    0,
  );

  function handleDelete(productId) {
    setCart((prev) => prev.filter((item) => item.id !== productId));
  }

  return (
    <>
      {cart.length === 0 && <p>Your cart is empty</p>}
      {cart.map(({ id, title, image, price, quantity }) => {
        return (
          <>
            <CartProduct
              key={id}
              id={id}
              quantity={quantity}
              title={title}
              image={image}
              price={price}
              increment={() => setCart((prev) => increment(prev, id))}
              decrement={() => setCart((prev) => decrement(prev, id))}
              deleteProduct={() => handleDelete(id)}
              setCart={setCart}
            />
          </>
        );
      })}
      <p>Total: {totalPrice.toFixed(2)}$</p>
    </>
  );
}
