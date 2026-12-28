import { Link, useParams } from "react-router-dom";
import ModelViewer from "../components/ModelViewer.jsx";
import { useShop } from "../context/ShopContext.jsx";
import { products } from "../data/products.js";
import { countPieces } from "../data/shapes.js";

function Product() {
  const { id } = useParams();
  const { cart, addToCart, formatPrice, error } = useShop();

  const product = products.find((item) => item.id === id);

  if (!product) {
    return (
      <p className="message">
        We don't have that model. <Link to="/">See all models</Link>
      </p>
    );
  }

  const { name, description, price, level, hours, size, background, turn } = product;
  const inCart = cart.find((item) => item.id === id);

  return (
    <section className="product">
      <div className="product-picture" style={{ background }}>
        <ModelViewer key={id} id={id} name={name} startTurn={turn} />
      </div>
      <div className="product-text">
        <Link to="/">All models</Link>
        <h1>{name}</h1>
        <p className="price">{formatPrice(price)}</p>
        {error && <p className="error">{error}</p>}
        <p>{description}</p>
        <dl>
          <div>
            <dt>Pieces</dt>
            <dd>{countPieces(id)}</dd>
          </div>
          <div>
            <dt>Difficulty</dt>
            <dd>{level}</dd>
          </div>
          <div>
            <dt>Time to build</dt>
            <dd>{hours === 1 ? "About 1 hour" : `About ${hours} hours`}</dd>
          </div>
          <div>
            <dt>Finished size</dt>
            <dd>{size}</dd>
          </div>
        </dl>
        <button onClick={() => addToCart(product)}>Add to cart</button>
        {inCart && (
          <p role="status">
            {inCart.quantity} in your cart. <Link to="/checkout">Go to checkout</Link>
          </p>
        )}
      </div>
    </section>
  );
}

export default Product;
