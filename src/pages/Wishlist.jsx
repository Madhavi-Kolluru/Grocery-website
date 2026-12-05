
import { Link } from "react-router-dom";
import { useWishlist } from "../hooks/useWishlist";
import { useCart } from "../hooks/useCart";
import "../styles/Wishlist.css";

export default function Wishlist() {
  const { wishlistItems, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();

  return (
    <section className="wishlist-page">
      <div className="wishlist-heading">
        <div>
          <p className="wishlist-eyebrow">YOUR FAVOURITES</p>
          <h1>My Wishlist</h1>
          <p>{wishlistItems.length} items</p>
        </div>
      </div>

      {wishlistItems.length === 0 ? (
        <div className="empty-wishlist">
          <div className="empty-heart">♡</div>
          <h2>Your wishlist is empty</h2>
          <p>Save your favourite products here for later.</p>
          <Link to="/products" className="wishlist-shop-button">
            Explore Products
          </Link>
        </div>
      ) : (
        <div className="wishlist-grid">
          {wishlistItems.map((item) => (
            <article className="wishlist-card" key={item.id}>
              <button
                className="wishlist-heart active"
                onClick={() => removeFromWishlist(item.id)}
                aria-label={`Remove ${item.name} from wishlist`}
              >
                ♥
              </button>

              <div className="wishlist-image">
                <img
                  src={item.image || (item.file ? `/images/${item.file}` : "")}
                  alt={item.name}
                />
              </div>

              <div className="wishlist-details">
                <h3>{item.name}</h3>
                <p>{item.weight || item.unit}</p>

                <div className="wishlist-price">
                  <strong>₹{item.price}</strong>
                  {item.oldPrice && (
                    <del>₹{item.oldPrice}</del>
                  )}
                </div>

                <button
                  className="wishlist-add-button"
                  onClick={() => addToCart(item)}
                >
                  Add to Cart
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
