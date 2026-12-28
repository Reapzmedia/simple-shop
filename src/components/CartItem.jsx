function CartItem({ item, onChangeQuantity, onRemove }) {
  const { id, title, price, quantity, thumbnail } = item;

  return (
    <li className="cart-item">
      <img src={thumbnail} alt="" />
      <div className="cart-info">
        <h2>{title}</h2>
        <p className="muted">${price.toFixed(2)} each</p>
      </div>
      <div className="quantity">
        <button onClick={() => onChangeQuantity(id, -1)} aria-label={`One less ${title}`}>
          −
        </button>
        <span>{quantity}</span>
        <button onClick={() => onChangeQuantity(id, 1)} aria-label={`One more ${title}`}>
          +
        </button>
      </div>
      <button className="link-button" onClick={() => onRemove(id)} aria-label={`Remove ${title}`}>
        Remove
      </button>
    </li>
  );
}

export default CartItem;
