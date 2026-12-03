
import "./Navbar.css";

function NavBar({ cartCount, onNavigate }) {
  return (
    <nav className="navbar">

      <div className="logo" onClick={() => onNavigate("home")}>
        <h1>
          urban<span>Wear</span>
        </h1>
      </div>

      <ul className="nav-links">
        <li>
          <button onClick={() => onNavigate("home")}>Home</button>
        </li>

        <li>
          <button onClick={() => onNavigate("shop")}>Shop</button>
        </li>

        <li>
          <button onClick={() => onNavigate("wishlist")}>Wishlist</button>
        </li>

        <li>
          <button onClick={() => onNavigate("cart")}>
            Cart ({cartCount || 0})
          </button>
        </li>

        <li>
          <button onClick={() => onNavigate("register")}>Get Started</button>
        </li>
      </ul>

    </nav>
  );
}

export default NavBar;
