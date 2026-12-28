import { createContext, useContext, useEffect, useState } from "react";

// A free public API. It gives the value of 1 US dollar in other currencies.
const API_URL = "https://open.er-api.com/v6/latest/USD";

const ShopContext = createContext();

// Holds the cart and the currency so that every page can use them.
export function ShopProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [currency, setCurrency] = useState("USD");
  const [rates, setRates] = useState({ USD: 1 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Load the exchange rates once, when the app starts.
  useEffect(() => {
    const loadRates = async () => {
      try {
        const response = await fetch(API_URL);
        const data = await response.json();
        if (!response.ok || data.result !== "success") {
          throw new Error("Request failed");
        }
        setRates(data.rates);
      } catch {
        setError("Exchange rates did not load, so prices are in US dollars. Refresh the page to try again.");
      } finally {
        setLoading(false);
      }
    };

    loadRates();
  }, []);

  // Turns a price in dollars into text in the chosen currency.
  const formatPrice = (dollars) =>
    new Intl.NumberFormat("en", {
      style: "currency",
      currency,
      maximumFractionDigits: currency === "PKR" ? 0 : 2,
      minimumFractionDigits: currency === "PKR" ? 0 : 2,
    }).format(dollars * rates[currency]);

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
        .map((item) => (item.id === id ? { ...item, quantity: item.quantity + amount } : item))
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (id) => {
    setCart((items) => items.filter((item) => item.id !== id));
  };

  const clearCart = () => setCart([]);

  const value = {
    cart,
    addToCart,
    changeQuantity,
    removeFromCart,
    clearCart,
    currency,
    setCurrency,
    formatPrice,
    loading,
    error,
  };

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
}

export const useShop = () => useContext(ShopContext);
