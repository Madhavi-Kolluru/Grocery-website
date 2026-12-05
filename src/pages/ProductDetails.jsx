
import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useCart } from "../hooks/useCart";
import { useWishlist } from "../hooks/useWishlist";
import "../styles/ProductDetails.css";

export default function ProductDetails({ products }) {
  const { id } = useParams();

  const product = products.find((item) => item.id === Number(id));

  const { addToCart } = useCart();
  const { addToWishlist, removeFromWishlist, isWishlisted } = useWishlist();

  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState("description");

  if (!product) {
    return (
      <div className="empty-state">
        <h2>Product not found</h2>
        <Link to="/products">Back to Products</Link>
      </div>
    );
  }

  const wishlisted = isWishlisted(product.id);

  function toggleWishlist() {
    if (wishlisted) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist({
        ...product,
        weight: product.unit,
      });
    }
  }

  function handleAddToCart() {
    addToCart({
      ...product,
      weight: product.unit,
    }, quantity);
  }

  return (
    <section className="product-details-page">
      <div className="product-details-breadcrumb">
        <Link to="/">Home</Link> /
        <Link to="/products"> Products</Link> /
        {product.name}
      </div>

      <div className="product-details-main">
        <div className="product-gallery">
          <div className="product-thumbnails">
            <div className="thumbnail active">
              <img src={product.image} alt={product.name} />
            </div>
          </div>

          <div className="product-main-image">
            <img src={product.image} alt={product.name} />
          </div>
        </div>

        <div className="product-details-info">
          <span className="details-category">{product.category}</span>

          <h1>{product.name}</h1>

          <p className="details-unit">
            {product.unit} | Farm Fresh
          </p>

          <div className="details-rating">
            <span>★★★★★</span>
            <strong>{product.rating}</strong>
            <small>Customer Rating</small>
          </div>

          <div className="details-price">
            <strong>₹{product.price}</strong>

            {product.oldPrice && (
              <del>₹{product.oldPrice}</del>
            )}

            {product.badge && (
              <span>{product.badge}</span>
            )}
          </div>

          <p className="details-description">
            Fresh, carefully selected {product.name.toLowerCase()},
            sourced to bring quality and freshness to your everyday shopping.
          </p>

          <div className="details-quantity">
            <button
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              disabled={quantity === 1}
            >
              −
            </button>

            <span>{quantity}</span>

            <button onClick={() => setQuantity((q) => q + 1)}>
              +
            </button>
          </div>

          <div className="details-actions">
            <button
              className="details-add-cart"
              onClick={handleAddToCart}
            >
              Add to Cart
            </button>

            <button
              className={`details-wishlist ${wishlisted ? "selected" : ""}`}
              onClick={toggleWishlist}
            >
              ♥
            </button>
          </div>
        </div>
      </div>

      <div className="product-benefits">
        <div>
          <span>🌿</span>
          <strong>Farm Fresh</strong>
          <small>Sourced directly</small>
        </div>

        <div>
          <span>♧</span>
          <strong>Quality Assured</strong>
          <small>Carefully selected</small>
        </div>

        <div>
          <span>♧</span>
          <strong>Easy Returns</strong>
          <small>Hassle-free</small>
        </div>
      </div>

      <div className="product-information">
        <div className="product-tabs">
          <button
            className={activeTab === "description" ? "active" : ""}
            onClick={() => setActiveTab("description")}
          >
            Description
          </button>

          <button
            className={activeTab === "nutrition" ? "active" : ""}
            onClick={() => setActiveTab("nutrition")}
          >
            Nutritional Info
          </button>

          <button
            className={activeTab === "reviews" ? "active" : ""}
            onClick={() => setActiveTab("reviews")}
          >
            Reviews
          </button>
        </div>

        <div className="product-tab-content">
          {activeTab === "description" && (
            <p>
              {product.name} is part of our {product.category} collection.
              Enjoy quality products selected for your everyday needs.
            </p>
          )}

          {activeTab === "nutrition" && (
            <p>
              Nutritional information is currently unavailable for this product.
            </p>
          )}

          {activeTab === "reviews" && (
            <p>
              Customer rating: {product.rating} out of 5.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
