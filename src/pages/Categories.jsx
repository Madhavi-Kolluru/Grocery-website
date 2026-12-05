
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import {
  ArrowRight,
  ShoppingBasket,
  Leaf
} from "lucide-react";
import "../styles/Categories.css";

// by madhu - shop by category page

function ShopByCategory() {

  // by madhu - category details
  const categories = [
    {
      name: "Fresh Vegetables",
      count: "45+ Products",
      image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=700",
      description: "Fresh and healthy vegetables for everyday cooking"
    },
    {
      name: "Fresh Fruits",
      count: "35+ Products",
      image: "https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=700",
      description: "Naturally sweet and juicy seasonal fruits"
    },
    {
      name: "Dairy & Eggs",
      count: "25+ Products",
      image: "https://images.unsplash.com/photo-1628088062854-d1870b4553da?w=700",
      description: "Fresh milk, cheese, butter and daily essentials"
    },
    {
      name: "Bakery",
      count: "20+ Products",
      image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=700",
      description: "Freshly baked bread and delicious treats"
    },
    {
      name: "Meat & Seafood",
      count: "30+ Products",
      image: "https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=700",
      description: "Quality meat and seafood selections"
    },
    {
      name: "Snacks & Beverages",
      count: "40+ Products",
      image: "https://images.unsplash.com/photo-1599490659213-e2b9527bd087?w=700",
      description: "Your favourite snacks and refreshing drinks"
    },
    {
      name: "Rice & Grains",
      count: "28+ Products",
      image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=700",
      description: "Everyday grains and pantry essentials"
    },
    {
      name: "Organic Products",
      count: "18+ Products",
      image: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=700",
      description: "Natural choices for a healthier lifestyle"
    }
  ];

  return (
    <>
      <Navbar />

      <main className="category-page">

        {/* by madhu - hero section */}
        <section className="category-hero">
          <div className="category-hero-content">
            <span className="category-label">
              <Leaf size={16} /> FRESH PICKS FOR YOU
            </span>

            <h1>
              Shop by <span>Category</span>
            </h1>

            <p>
              Explore our wide collection of fresh groceries,
              handpicked products and everyday essentials.
            </p>

            <a href="#category-list" className="category-hero-btn">
              Explore Categories <ArrowRight size={18} />
            </a>
          </div>

          <div className="category-hero-image">
            <img
              src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=1000"
              alt="Fresh vegetables and groceries"
            />
          </div>
        </section>

        {/* by madhu - category heading */}
        <section className="category-section" id="category-list">
          <div className="category-heading">
            <span>EXPLORE OUR COLLECTION</span>
            <h2>Find Your Favourite Category</h2>
            <p>
              Everything you need, all in one place.
            </p>
          </div>

          <div className="category-grid">
            {categories.map((category, index) => (
              <a
                href="/products"
                className="category-card"
                key={index}
              >
                <div className="category-card-image">
                  <img src={category.image} alt={category.name} />
                  <span className="category-count">
                    {category.count}
                  </span>
                </div>

                <div className="category-card-content">
                  <div>
                    <h3>{category.name}</h3>
                    <p>{category.description}</p>
                  </div>

                  <span className="category-arrow">
                    <ArrowRight size={19} />
                  </span>
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* by madhu - bottom banner */}
        <section className="category-bottom-banner">
          <div>
            <ShoppingBasket size={35} />
            <h2>Freshness Delivered to Your Doorstep</h2>
            <p>
              Make your everyday shopping simple, fresh and convenient.
            </p>
          </div>

          <a href="/products">
            Start Shopping <ArrowRight size={18} />
          </a>
        </section>

      </main>

      <Footer />
    </>
  );
}

export default ShopByCategory;
