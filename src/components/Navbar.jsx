
import { useEffect, useRef, useState } from "react";
import "bootstrap-icons/font/bootstrap-icons.css";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../hooks/useCart";
import "../styles/Navbar.css";

export default function Navbar({ products = [] }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);

  const navigate = useNavigate();
  const { itemCount } = useCart();
  const searchRef = useRef(null);

  const closeMenu = () => setMenuOpen(false);

  // Live product search
  const filteredProducts = products.filter((product) => {
    const query = search.trim().toLowerCase();

    if (!query) return false;

    return (
      product.name.toLowerCase().includes(query) ||
      product.category.toLowerCase().includes(query)
    );
  }).slice(0, 6);

  // Close suggestions when clicking outside
  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (
        searchRef.current &&
        !searchRef.current.contains(event.target)
      ) {
        setShowSuggestions(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, []);

  // Submit search
  const handleSearch = (e) => {
    e.preventDefault();

    if (search.trim() && filteredProducts.length > 0) {
      navigate(`/products?search=${encodeURIComponent(search.trim())}`);
      setSearch("");
      setShowSuggestions(false);
      closeMenu();
    } else {
      setShowSuggestions(true);
    }
  };

  // Open selected product
  const handleProductClick = (product) => {
    navigate(`/product/${product.id}`);
    setSearch("");
    setShowSuggestions(false);
    closeMenu();
  };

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

        {/* Live Search */}
        <form
          className="navbar-search"
          onSubmit={handleSearch}
          ref={searchRef}
        >
          <input
            type="text"
            placeholder="Search for groceries..."
            value={search}
            autoComplete="off"
            onChange={(e) => {
              setSearch(e.target.value);
              setShowSuggestions(true);
            }}
            onFocus={() => {
              if (search.trim()) setShowSuggestions(true);
            }}
            aria-label="Search groceries"
            aria-expanded={showSuggestions && !!search.trim()}
          />

          {search && (
            <button
              type="button"
              className="search-clear-btn"
              onClick={() => {
                setSearch("");
                setShowSuggestions(false);
              }}
              aria-label="Clear search"
            >
              &times;
            </button>
          )}

          <button type="submit" aria-label="Search">
            ⌕
          </button>

          {/* Suggestions Dropdown */}
          {showSuggestions && search.trim() && (
            <div className="search-suggestions">

              {filteredProducts.length > 0 ? (
                <>
                  <p className="suggestion-heading">
                    Matching Products
                    <span>{filteredProducts.length}</span>
                  </p>

                  {filteredProducts.map((product) => (
                    <button
                      type="button"
                      className="suggestion-item"
                      key={product.id}
                      onClick={() => handleProductClick(product)}
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        className="suggestion-image"
                      />

                      <span className="suggestion-details">
                        <strong>{product.name}</strong>
                        <small>
                          {product.category} · {product.unit}
                        </small>
                      </span>

                      <span className="suggestion-price">
                        ₹{product.price}
                      </span>
                    </button>
                  ))}
                </>
              ) : (
                <div className="suggestion-empty">
                  <i className="bi bi-search"></i>
                  <strong>No products found</strong>
                  <span>
                    We couldn't find "{search}" in our store.
                  </span>
                  <small>
                    Try searching for fruits, vegetables or dairy.
                  </small>
                </div>
              )}
            </div>
          )}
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
