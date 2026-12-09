export default function decrement(cart, productId) {
  const product = cart.find((item) => item.id === productId);
  if (!product) return cart;

  if (product.quantity <= 1) {
    return cart.filter((item) => item.id !== productId);
  }

  return cart.map((item) =>
    item.id === productId ? { ...item, quantity: item.quantity - 1 } : item,
  );
}
