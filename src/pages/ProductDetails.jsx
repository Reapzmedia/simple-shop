import { Link, useParams } from "react-router-dom";
import { useShop } from "../context/ShopContext.jsx";

function ProductDetails() {
  const { id } = useParams();
  const { products, loading, error, cart, addToCart } = useShop();

  if (loading) return <p className="message">Loading product...</p>;
  if (error) return <p className="message error">{error}</p>;

  const product = products.find((item) => item.id === Number(id));

  if (!product) {
    return (
      <p className="message">
        Product not found. <Link to="/">Go to products</Link>
      </p>
    );
  }

  const { title, description, price, rating, category, thumbnail } = product;
  const inCart = cart.find((item) => item.id === product.id);

  return (
    <>
      <Link to="/">← Back to products</Link>
      <section className="details">
        <img src={thumbnail} alt={title} />
        <div>
          <p className="muted">{category}</p>
          <h1>{title}</h1>
          <p>{description}</p>
          <p className="muted">Rating: {rating} / 5</p>
          <p className="price">${price.toFixed(2)}</p>
          <button onClick={() => addToCart(product)}>Add to cart</button>
          {inCart && <p className="success">In your cart: {inCart.quantity}</p>}
        </div>
      </section>
    </>
  );
}

export default ProductDetails;
