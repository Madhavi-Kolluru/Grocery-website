
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../styles/Navbar.css";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [search, setSearch] = useState("");

  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();

    if (search.trim()) {
      navigate(`/products?search=${encodeURIComponent(search.trim())}`);
      setSearch("");
    }
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="main-navbar">

      {/* Logo */}
      <Link to="/" className="brand-logo" onClick={closeMenu}>
        <span className="brand-icon">🌿</span>
        <span>Fresh<span className="brand-highlight">Cart</span></span>
      </Link>

      {/* Mobile Menu Button */}
      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation"
        aria-expanded={menuOpen}
      >
        {menuOpen ? "✕" : "☰"}
      </button>

      {/* Navigation Content */}
      <div className={`navbar-content ${menuOpen ? "active" : ""}`}>

        <div className="nav-links">
          <Link to="/" onClick={closeMenu}>Home</Link>
          <Link to="/products" onClick={closeMenu}>Products</Link>
          <Link to="/categories" onClick={closeMenu}>Categories</Link>
          <Link to="/offers" onClick={closeMenu}>Offers</Link>
          <Link to="/about" onClick={closeMenu}>About</Link>
          <Link to="/contact" onClick={closeMenu}>Contact</Link>
        </div>

        {/* Search Bar */}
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

        {/* Navbar Icons */}
        <div className="navbar-actions">

          <Link
            to="/login"
            className="nav-icon"
            aria-label="Account"
            title="My Account"
            onClick={closeMenu}
          >
            ♙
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
            aria-label="Shopping Cart"
            title="Shopping Cart"
            onClick={closeMenu}
          >
            🛒
            <span className="cart-count">0</span>
          </Link>

        </div>
      </div>
    </nav>
  );
}
