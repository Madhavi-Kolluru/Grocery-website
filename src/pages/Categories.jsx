
import React from "react";
import "../styles/Categories.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const categories = [
  {
    id: 1,
    name: "Fruits",
    image:
      "https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=600",
  },
  {
    id: 2,
    name: "Vegetables",
    image:
      "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=600",
  },
  {
    id: 3,
    name: "Dairy & Eggs",
    image:
      "https://images.unsplash.com/photo-1628088062854-d1870b4553da?w=600",
  },
  {
    id: 4,
    name: "Bakery",
    image:
      "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=600",
  },
  {
    id: 5,
    name: "Snacks",
    image:
      "https://images.unsplash.com/photo-1576618148400-f54bed99fcfd?w=600",
  },
  {
    id: 6,
    name: "Beverages",
    image:
      "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=600",
  },
  {
    id: 7,
    name: "Rice & Pulses",
    image:
      "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=600",
  },
  {
    id: 8,
    name: "Household",
    image:
      "https://images.unsplash.com/photo-1563453392212-326f5e854473?w=600",
  },
];

function Categories() {
  const handleCategoryClick = (category) => {
    window.location.href = `/products?category=${encodeURIComponent(
      category
    )}`;
  };

  return (
    <main className="categories-page">

      {/* Decorative Leaves */}
      <div className="leaf-decoration leaf-top-right">
        <span>🌿</span>
      </div>

      <div className="leaf-decoration leaf-top-left">
        <span>🌿</span>
      </div>

      <div className="leaf-decoration leaf-bottom-left">
        <span>🌿</span>
      </div>

      <div className="leaf-decoration leaf-bottom-right">
        <span>🌿</span>
      </div>

      <section className="categories-container">

        {/* Page Heading */}
        <div className="categories-heading">
          <h1>Shop by Category</h1>

          <p>
            Explore a wide range of fresh groceries,
            <br />
            all in one place.
          </p>
        </div>

        {/* Category Cards */}
        <div className="categories-grid">

          {categories.map((category) => (
            <div
              className="category-card"
              key={category.id}
              onClick={() =>
                handleCategoryClick(category.name)
              }
              role="link"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  handleCategoryClick(category.name);
                }
              }}
            >

              <div className="category-image">
                <img
                  src={category.image}
                  alt={category.name}
                  loading="lazy"
                />
              </div>

              <h3>{category.name}</h3>

            </div>
          ))}

        </div>

      </section>
    </main>
  );
}

export default Categories;
