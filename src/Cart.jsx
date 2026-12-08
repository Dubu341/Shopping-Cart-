import { useOutletContext } from "react-router";
import CartProduct from "./components/cartProduct";

export default function Cart() {
  const { cart, setCart } = useOutletContext();

  const totalPrice = cart.reduce(
    (acc, product) => acc + product.price * product.quantity,
    0,
  );

  function increment(productId) {
    setCart((prev) => {
      return prev.map((item) =>
        item.id === productId ? { ...item, quantity: item.quantity + 1 } : item,
      );
    });
  }
  function decrement(productId) {
    const product = cart.find((item) => item.id === productId);
    if (product?.quantity <= 1) handleDelete(productId);
    else {
      setCart((prev) => {
        return prev.map((item) =>
          item.id === productId
            ? { ...item, quantity: item.quantity - 1 }
            : item,
        );
      });
    }
  }

  function handleDelete(productId) {
    setCart((prev) => prev.filter((item) => item.id !== productId));
  }

  return cart.map(({ id, title, image, price, quantity }) => {
    return (
      <>
        <CartProduct
          key={id}
          id={id}
          quantity={quantity}
          title={title}
          image={image}
          price={price}
          increment={increment}
          decrement={decrement}
          deleteProduct={handleDelete}
        />
        <p>Total: {totalPrice.toFixed(2)}$</p>
      </>
    );
  });
}
