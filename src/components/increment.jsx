export default function increment(productId, setCart) {
  setCart((prev) => {
    return prev.map((item) =>
      item.id === productId ? { ...item, quantity: item.quantity + 1 } : item,
    );
  });
}
