
import { Link } from "react-router-dom";
import "../styles/footer.css";

export default function Footer() {
  const handleSubscribe = (e) => {
    e.preventDefault();
    alert("Thank you for subscribing to FreshCart!");
    e.target.reset();
  };

  return (
    <footer className="freshcart-footer">

      <div className="footer-container">

        {/* Brand Section */}
        <div className="footer-brand">
          <Link to="/" className="footer-logo">
            <span>🌿</span>
            FreshCart
          </Link>

          <p>
            Fresh, healthy and high-quality groceries
            delivered to your doorstep.
            Freshness you can trust, every day.
          </p>

          <div className="social-links">
            <a href="https://instagram.com" target="_blank" rel="noreferrer"
              aria-label="Instagram">◎</a>
            <a href="https://facebook.com" target="_blank" rel="noreferrer"
              aria-label="Facebook">f</a>
            <a href="https://youtube.com" target="_blank" rel="noreferrer"
              aria-label="YouTube">▶</a>
            <a href="https://x.com" target="_blank" rel="noreferrer"
              aria-label="X">𝕏</a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="footer-column">
          <h3>Quick Links</h3>
          <Link to="/">Home</Link>
          <Link to="/products">My Products</Link>
          <Link to="/categories">Categories</Link>
          <Link to="/offers">Offers</Link>
          <Link to="/about">About Us</Link>
          <Link to="/contact">Contact</Link>
        </div>

        {/* Customer Support */}
        <div className="footer-column">
          <h3>Customer Support</h3>
          <Link to="/my-account">My Account</Link>
          <Link to="/orders">My Orders</Link>
          <Link to="/wishlist">Wishlist</Link>
          <Link to="/faqs">FAQs</Link>
          <Link to="/returns">Returns & Refunds</Link>
        </div>

        {/* Newsletter */}
        <div className="footer-newsletter">
          <h3>Stay Updated</h3>
          <p>
            Subscribe to get updates on fresh arrivals,
            exclusive offers and seasonal deals.
          </p>

          <form onSubmit={handleSubscribe}>
            <input
              type="email"
              placeholder="Enter your email"
              aria-label="Email address"
              required
            />
            <button type="submit" aria-label="Subscribe">
              →
            </button>
          </form>
        </div>

      </div>

      {/* Footer Bottom */}
      <div className="footer-bottom">
        <p>© 2026 FreshCart. All Rights Reserved.</p>

        <div>
          <Link to="/privacy-policy">Privacy Policy</Link>
          <span>|</span>
          <Link to="/terms">Terms & Conditions</Link>
        </div>
      </div>

    </footer>
  );
}
