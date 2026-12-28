import { Link, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import ScrollToTop from "./components/ScrollToTop.jsx";
import Home from "./pages/Home.jsx";
import Product from "./pages/Product.jsx";
import Checkout from "./pages/Checkout.jsx";

function App() {
  return (
    <>
      <ScrollToTop />
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/product/:id" element={<Product />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route
            path="*"
            element={
              <p className="message">
                Page not found. <Link to="/">See all models</Link>
              </p>
            }
          />
        </Routes>
      </main>
      <footer className="container">
        <p>Crease is a student project. The kits are not really for sale.</p>
        <a href="https://www.exchangerate-api.com">Rates By Exchange Rate API</a>
      </footer>
    </>
  );
}

export default App;
