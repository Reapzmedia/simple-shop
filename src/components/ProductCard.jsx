import { Link } from "react-router-dom";

function ProductCard({ product, onAdd }) {
  const { id, title, price, category, thumbnail } = product;

  return (
    <article className="card">
      <Link to={`/product/${id}`} className="card-link">
        <img src={thumbnail} alt="" />
        <h2>{title}</h2>
      </Link>
      <p className="muted">{category}</p>
      <div className="card-footer">
        <strong>${price.toFixed(2)}</strong>
        <button onClick={() => onAdd(product)} aria-label={`Add ${title} to cart`}>
          Add to cart
        </button>
      </div>
    </article>
  );
}

export default ProductCard;
