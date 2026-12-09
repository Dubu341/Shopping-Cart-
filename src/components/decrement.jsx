export default function decrement(productId, setCart) {
  setCart((prev) => {
    const product = prev.find((item) => item.id === productId);
    if (!product) return prev;

    if (product.quantity <= 1) {
      return prev.filter((item) => item.id !== productId);
    }

    return prev.map((item) =>
      item.id === productId ? { ...item, quantity: item.quantity - 1 } : item,
    );
  });
}
