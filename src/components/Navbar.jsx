
import { useState } from "react";
import "bootstrap-icons/font/bootstrap-icons.css";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../hooks/useCart";
import "../styles/Navbar.css";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [search, setSearch] = useState("");

  const navigate = useNavigate();
  const { itemCount } = useCart();

  const handleSearch = (e) => {
    e.preventDefault();

    if (search.trim()) {
      navigate(`/products?search=${encodeURIComponent(search.trim())}`);
      setSearch("");
      closeMenu();
    }
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="main-navbar">
      <Link to="/" className="brand-logo" onClick={closeMenu}>
        <span className="brand-icon">🌿</span>
        <span>
          Fresh<span className="brand-highlight">Cart</span>
        </span>
      </Link>

      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation"
        aria-expanded={menuOpen}
      >
        {menuOpen ? "✕" : "☰"}
      </button>

      <div className={`navbar-content ${menuOpen ? "active" : ""}`}>
        <div className="nav-links">
          <Link to="/" onClick={closeMenu}>Home</Link>
          <Link to="/products" onClick={closeMenu}>Products</Link>
          <Link to="/categories" onClick={closeMenu}>Categories</Link>
          <Link to="/offers" onClick={closeMenu}>Offers</Link>
          <Link to="/about" onClick={closeMenu}>About</Link>
          <Link to="/contact" onClick={closeMenu}>Contact</Link>
        </div>

        <form className="navbar-search" onSubmit={handleSearch}>
          <input
            type="text"
            placeholder="Search for groceries..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button type="submit" aria-label="Search">
            ⌕
          </button>
        </form>

        <div className="navbar-actions">
          <Link
            to="/login"
            className="nav-icon"
            aria-label="Account"
            title="My Account"
            onClick={closeMenu}
          >
            <i className="bi bi-person"></i>
          </Link>

          <Link
            to="/wishlist"
            className="nav-icon"
            aria-label="Wishlist"
            title="Wishlist"
            onClick={closeMenu}
          >
            ♡
          </Link>

          <Link
            to="/cart"
            className="nav-icon cart-icon"
            aria-label={`Shopping Cart, ${itemCount} items`}
            title="Shopping Cart"
            onClick={closeMenu}
          >
          <i className="bi bi-basket3"></i>
            <span className="cart-count">{itemCount}</span>
          </Link>
        </div>
      </div>
    </nav>
  );
}
