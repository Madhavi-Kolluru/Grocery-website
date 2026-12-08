
import { Link } from "react-router-dom";
import { useWishlist } from "../hooks/useWishlist";
import { useCart } from "../hooks/useCart";
import "../styles/Wishlist.css";

export default function Wishlist() {
  const { wishlistItems, removeFromWishlist } = useWishlist();
  const { addToCart, cartItems } = useCart();

  return (
    <div className="wishlist-page">
      <div className="wishlist-heading">
        <p className="wishlist-eyebrow">YOUR FAVOURITES</p>
        <h1>My Wishlist</h1>
        <p>{wishlistItems.length} items</p>
      </div>

      {wishlistItems.length === 0 ? (
        <div className="empty-wishlist">
          <div className="empty-heart">♡</div>
          <h2>Your wishlist is empty</h2>
          <p>Save your favourite products here!</p>
          <Link to="/" className="wishlist-shop-button">
            Continue Shopping
          </Link>
        </div>
      ) : (
        <div className="wishlist-grid">
          {wishlistItems.map((item) => {
            const isAdded = cartItems.some(
              (cartItem) => cartItem.id === item.id
            );

            const productImage =
              item.image || (item.file ? `/images/${item.file}` : "");

            return (
              <div className="wishlist-card" key={item.id}>
                <button
                  className="wishlist-heart active"
                  onClick={() => removeFromWishlist(item.id)}
                  aria-label="Remove from wishlist"
                >
                  ♥
                </button>

                <div className="wishlist-image">
                  {productImage && (
                    <img src={productImage} alt={item.name} />
                  )}
                </div>

                <div className="wishlist-details">
                  <h3>{item.name}</h3>

                  <p className="wishlist-weight">
                    {item.weight || item.quantity || ""}
                  </p>

                  <div className="wishlist-price">
                    <strong>₹{item.price}</strong>

                    {item.originalPrice && (
                      <del>₹{item.originalPrice}</del>
                    )}
                  </div>

                  <button
                    className={`wishlist-add-button ${
                      isAdded ? "added" : ""
                    }`}
                    onClick={() => addToCart(item)}
                    disabled={isAdded}
                  >
                    {isAdded ? "✓ Added" : "Add to Cart"}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
