import { useState } from "react";
import ProductCard from "../components/ProductCard.jsx";
import { useShop } from "../context/ShopContext.jsx";

function Home() {
  const { products, loading, error, addToCart } = useShop();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");

  if (loading) return <p className="message">Loading products...</p>;
  if (error) return <p className="message error">{error}</p>;

  // A Set removes the repeated category names.
  const categories = [...new Set(products.map((product) => product.category))];

  const visibleProducts = products.filter((product) => {
    const matchesSearch = product.title.toLowerCase().includes(search.trim().toLowerCase());
    const matchesCategory = category === "all" || product.category === category;
    return matchesSearch && matchesCategory;
  });

  return (
    <>
      <h1>Products</h1>
      <div className="filters">
        <input
          type="search"
          placeholder="Search products"
          aria-label="Search products"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
        <select
          aria-label="Category"
          value={category}
          onChange={(event) => setCategory(event.target.value)}
        >
          <option value="all">All categories</option>
          {categories.map((name) => (
            <option key={name} value={name}>
              {name}
            </option>
          ))}
        </select>
      </div>

      {visibleProducts.length === 0 ? (
        <p className="message">No products match your search.</p>
      ) : (
        <div className="grid">
          {visibleProducts.map((product) => (
            <ProductCard key={product.id} product={product} onAdd={addToCart} />
          ))}
        </div>
      )}
    </>
  );
}

export default Home;
