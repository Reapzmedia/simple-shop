import { Link, NavLink } from "react-router-dom";
import { useShop } from "../context/ShopContext.jsx";

function Navbar() {
  const { cart } = useShop();

  let itemCount = 0;
  cart.forEach((item) => {
    itemCount += item.quantity;
  });

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="logo">
          Simple Shop
        </Link>
        <nav>
          <NavLink to="/" end>
            Products
          </NavLink>
          <NavLink to="/cart">Cart ({itemCount})</NavLink>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
