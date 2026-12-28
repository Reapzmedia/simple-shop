import { useState } from "react";
import { Link } from "react-router-dom";
import { useShop } from "../context/ShopContext.jsx";
import PaperModel from "./PaperModel.jsx";

function ProductCard({ product, onAdd }) {
  const { id, name, price, level, background, turn = -28 } = product;
  const { formatPrice } = useShop();
  const [active, setActive] = useState(false);

  return (
    <article className={id === "star" ? "card light-text" : "card"} style={{ background }}>
      <Link
        to={`/product/${id}`}
        className="card-link"
        onPointerEnter={() => setActive(true)}
        onPointerLeave={() => setActive(false)}
      >
        <PaperModel id={id} turn={active ? turn + 50 : turn} label="" />
        <h3>{name}</h3>
      </Link>
      <div className="card-footer">
        <p>
          <strong>{formatPrice(price)}</strong>
          <span>{level} build</span>
        </p>
        <button onClick={() => onAdd(product)} aria-label={`Add ${name} to cart`}>
          Add to cart
        </button>
      </div>
    </article>
  );
}

export default ProductCard;
