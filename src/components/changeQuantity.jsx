export default function changeQuantity(cart, id, quantity) {
  return cart.map((item) =>
    item.id === id ? { ...item, quantity: quantity } : item,
  );
}
