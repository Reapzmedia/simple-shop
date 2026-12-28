import { useState } from "react";
import { Link } from "react-router-dom";
import ModelViewer from "../components/ModelViewer.jsx";
import PaperModel from "../components/PaperModel.jsx";
import ProductCard from "../components/ProductCard.jsx";
import { useShop } from "../context/ShopContext.jsx";
import { products } from "../data/products.js";

const categories = ["All", "Animals", "Decoration", "Desk"];

const steps = [
  { title: "Cut", text: "Cut out the printed pieces along the solid lines.", apart: 1 },
  { title: "Fold", text: "Crease the dashed lines. A ruler keeps them straight.", apart: 0.4 },
  { title: "Glue", text: "Match the numbers on the tabs and glue them one by one.", apart: 0 },
];

function Home() {
  const { addToCart, error } = useShop();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const visibleProducts = products.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(search.trim().toLowerCase());
    const matchesCategory = category === "All" || product.category === category;
    return matchesSearch && matchesCategory;
  });

  return (
    <>
      <section className="hero">
        <div className="container hero-inner">
          <div className="hero-text">
            <h1>
              Cut it, fold it,
              <br />
              hang a fox on your wall.
            </h1>
            <p>
              Crease sells paper model kits. We post you printed card sheets. You need scissors,
              glue and a free afternoon.
            </p>
            <div className="hero-actions">
              <a href="#models" className="button">
                See all models
              </a>
              <Link to="/product/fox">Look at the fox</Link>
            </div>
          </div>
          <ModelViewer id="fox" name="Fox head" buildOnLoad />
        </div>
      </section>

      <section id="models" className="models">
        <div className="container models-top">
          <h2>All models</h2>
          <input
            type="search"
            placeholder="Search models"
            aria-label="Search models"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
          <div className="categories">
            {categories.map((name) => (
              <button
                key={name}
                className={name === category ? "selected" : ""}
                aria-pressed={name === category}
                onClick={() => setCategory(name)}
              >
                {name}
              </button>
            ))}
          </div>
        </div>
        {error && <p className="container error">{error}</p>}

        {visibleProducts.length === 0 ? (
          <p className="message">No models match your search. Try “fox” or choose All.</p>
        ) : (
          <div className="grid">
            {visibleProducts.map((product) => (
              <ProductCard key={product.id} product={product} onAdd={addToCart} />
            ))}
          </div>
        )}
      </section>

      <section className="container how">
        <h2>How a kit goes together</h2>
        <ol>
          {steps.map(({ title, text, apart }) => (
            <li key={title}>
              <PaperModel id="heart" apart={apart} label="" />
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}

export default Home;
