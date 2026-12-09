export default function decrement(productId, setCart, handleDelete, cart) {
  const product = cart.find((item) => item.id === productId);
  if (product?.quantity <= 1) handleDelete(productId);
  else {
    setCart((prev) => {
      return prev.map((item) =>
        item.id === productId ? { ...item, quantity: item.quantity - 1 } : item,
      );
    });
  }
}
