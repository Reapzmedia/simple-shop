import { useState } from "react";
import { Link } from "react-router-dom";
import CartItem from "../components/CartItem.jsx";
import CheckoutForm from "../components/CheckoutForm.jsx";
import { useShop } from "../context/ShopContext.jsx";

function Cart() {
  const { cart, changeQuantity, removeFromCart, clearCart } = useShop();
  const [customer, setCustomer] = useState("");

  const handleOrder = (name) => {
    setCustomer(name);
    clearCart();
  };

  if (customer) {
    return (
      <p className="message success">
        Thank you, {customer}! Your order has been placed. <Link to="/">Shop again</Link>
      </p>
    );
  }

  if (cart.length === 0) {
    return (
      <p className="message">
        Your cart is empty. <Link to="/">Browse products</Link>
      </p>
    );
  }

  let total = 0;
  cart.forEach(({ price, quantity }) => {
    total += price * quantity;
  });

  return (
    <>
      <h1>Your cart</h1>
      <div className="cart-layout">
        <section>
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
          <p className="price">Total: ${total.toFixed(2)}</p>
        </section>
        <CheckoutForm onOrder={handleOrder} />
      </div>
    </>
  );
}

export default Cart;
