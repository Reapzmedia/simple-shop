import { useShop } from "../context/ShopContext.jsx";
import PaperModel from "./PaperModel.jsx";

function CartItem({ item, onChangeQuantity, onRemove }) {
  const { id, name, price, quantity, background, turn } = item;
  const { formatPrice } = useShop();

  return (
    <li className="cart-item">
      <div className="cart-picture" style={{ background }}>
        <PaperModel id={id} turn={turn} label="" />
      </div>
      <div className="cart-info">
        <h2>{name}</h2>
        <p>{formatPrice(price)} each</p>
        <button className="link-button" onClick={() => onRemove(id)} aria-label={`Remove ${name}`}>
          Remove
        </button>
      </div>
      <div className="quantity">
        <button onClick={() => onChangeQuantity(id, -1)} aria-label={`One less ${name}`}>
          −
        </button>
        <span>{quantity}</span>
        <button onClick={() => onChangeQuantity(id, 1)} aria-label={`One more ${name}`}>
          +
        </button>
      </div>
    </li>
  );
}

export default CartItem;
