export default function increment(cart, productId) {
  return cart.map((item) =>
    item.id === productId ? { ...item, quantity: item.quantity + 1 } : item,
  );
}
