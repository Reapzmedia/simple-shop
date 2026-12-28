import { useState } from "react";
import { Link } from "react-router-dom";
import CartItem from "../components/CartItem.jsx";
import CheckoutForm from "../components/CheckoutForm.jsx";
import PaperModel from "../components/PaperModel.jsx";
import { useShop } from "../context/ShopContext.jsx";

function Checkout() {
  const { cart, changeQuantity, removeFromCart, clearCart, formatPrice, error } = useShop();
  const [customer, setCustomer] = useState("");

  const handleOrder = (name) => {
    setCustomer(name);
    clearCart();
  };

  if (customer) {
    return (
      <div className="message">
        <PaperModel id="star" label="" />
        <h1>Thank you, {customer}</h1>
        <p>
          Your order is placed. <Link to="/">See more models</Link>
        </p>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="message">
        <PaperModel id="heart" apart={0.7} label="" />
        <h1>Your cart is empty</h1>
        <p>
          <Link to="/">Pick a model to build</Link>
        </p>
      </div>
    );
  }

  const total = cart.reduce((sum, { price, quantity }) => sum + price * quantity, 0);

  return (
    <div className="container checkout-page">
      <section>
        <h1>Checkout</h1>
        {error && <p className="error">{error}</p>}
        <ul className="cart-list">
          {cart.map((item) => (
            <CartItem
              key={item.id}
              item={item}
              onChangeQuantity={changeQuantity}
              onRemove={removeFromCart}
            />
          ))}
        </ul>
        <p className="price">Total: {formatPrice(total)}</p>
      </section>
      <CheckoutForm onOrder={handleOrder} />
    </div>
  );
}

export default Checkout;
