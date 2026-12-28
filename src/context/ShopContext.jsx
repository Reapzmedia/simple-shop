import { createContext, useContext, useEffect, useState } from "react";

const API_URL = "https://dummyjson.com/products?limit=30";

const ShopContext = createContext();

// Holds the products and the cart so that every page can use them.
export function ShopProvider({ children }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [cart, setCart] = useState([]);

  // Load the products once, when the app starts.
  useEffect(() => {
    const loadProducts = async () => {
      try {
        const response = await fetch(API_URL);
        if (!response.ok) {
          throw new Error("Request failed");
        }
        const data = await response.json();
        setProducts(data.products);
      } catch {
        setError("Could not load the products. Check your internet and refresh the page.");
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, []);

  const addToCart = (product) => {
    setCart((items) => {
      const existing = items.find((item) => item.id === product.id);
      if (existing) {
        return items.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...items, { ...product, quantity: 1 }];
    });
  };

  // Lowering the quantity to 0 removes the item.
  const changeQuantity = (id, amount) => {
    setCart((items) =>
      items
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + amount } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (id) => {
    setCart((items) => items.filter((item) => item.id !== id));
  };

  const clearCart = () => setCart([]);

  const value = {
    products,
    loading,
    error,
    cart,
    addToCart,
    changeQuantity,
    removeFromCart,
    clearCart,
  };

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
}

export const useShop = () => useContext(ShopContext);
