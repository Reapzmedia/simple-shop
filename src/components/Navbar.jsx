import { Link, NavLink } from "react-router-dom";
import { useShop } from "../context/ShopContext.jsx";
import CurrencyPicker from "./CurrencyPicker.jsx";

function Navbar() {
  const { cart } = useShop();
  const itemCount = cart.reduce((total, item) => total + item.quantity, 0);

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="logo">
          Crease
        </Link>
        <CurrencyPicker />
        <nav>
          <NavLink to="/" end>
            Models
          </NavLink>
          <NavLink to="/checkout">Cart ({itemCount})</NavLink>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
