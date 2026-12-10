import { useOutletContext } from "react-router";
import CartProduct from "./components/cartProduct";
import increment from "./components/increment";
import decrement from "./components/decrement";
import { Link } from "react-router";
import "./styles/cart.css";
import changeQuantity from "./components/changeQuantity";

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
      {cart.length === 0 ? (
        <section className="cart-empty">
          <h1>Your cart is empty.</h1>
          <Link className="link-button" to={"/store"}>
            Continue shopping
          </Link>
        </section>
      ) : (
        <section className="cart-page">
          <div className="cart-heading">
            <h1>Your cart</h1>
            <Link to={"/store"}>Continue shopping</Link>
          </div>
          <div className="cart-columns ">
            <span>Product</span>
            <span>Quantity</span>
            <span>Total</span>
          </div>
          <ul className="cart-items">
            {cart.map(({ id, title, image, price, quantity }) => {
              return (
                <CartProduct
                  key={id}
                  id={id}
                  quantity={quantity}
                  title={title}
                  image={image}
                  price={price}
                  increment={() => setCart((prev) => increment(prev, id))}
                  decrement={() => setCart((prev) => decrement(prev, id))}
                  changeQuantity={(newQuantity) =>
                    setCart((prev) => changeQuantity(prev, id, newQuantity))
                  }
                  deleteProduct={() => handleDelete(id)}
                  setCart={setCart}
                />
              );
            })}
          </ul>
          <div className="cart-summary">
            <p className="cart-summary-total ">
              Total: ${totalPrice.toFixed(2)}
            </p>
            <button className="checkout-button">Check out</button>
          </div>
        </section>
      )}
    </>
  );
}
