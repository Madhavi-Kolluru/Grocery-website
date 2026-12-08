import { useMemo, useState } from "react";
import {
  BrowserRouter,
  Link,
  Navigate,
  Route,
  Routes,
  useSearchParams,
} from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import CategoriesPage from "./pages/Categories";
import Home from "./pages/Home";
import Account from "./pages/Account";
import Checkout from "./pages/Checkout";
import { CartProvider, useCart } from "./hooks/useCart";
import Cart from "./pages/Cart";
import { WishlistProvider } from "./hooks/useWishlist";
import { useWishlist } from "./hooks/useWishlist";
import Wishlist from "./pages/Wishlist";
import Contact from "./pages/Contact";
import Offers from "./pages/Offers";
import About from "./pages/About";
import ProductDetails from "./pages/ProductDetails";
import "./App.css";

const products = [
  {
    id: 1,
    name: "Fresh Apples",
    category: "Fruits",
    price: 120,
    oldPrice: 140,
    unit: "500 g",
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1570913149827-d2ac84ab3f9a?auto=format&fit=crop&w=700&q=85",
    badge: "15% OFF",
  },
  {
    id: 2,
    name: "Banana (Robusta)",
    category: "Fruits",
    price: 48,
    unit: "1 kg",
    rating: 4.6,
    image:
      "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&w=700&q=85",
  },
  {
    id: 3,
    name: "Tomatoes",
    category: "Vegetables",
    price: 30,
    unit: "500 g",
    rating: 4.5,
    image:
      "https://images.unsplash.com/photo-1546094096-0df4bcaaa337?auto=format&fit=crop&w=700&q=85",
  },
  {
    id: 4,
    name: "Broccoli",
    category: "Vegetables",
    price: 60,
    unit: "250 g",
    rating: 4.7,
    image:
      "https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?auto=format&fit=crop&w=700&q=85",
  },
  {
    id: 5,
    name: "Amul Butter",
    category: "Dairy & Eggs",
    price: 58,
    unit: "100 g",
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?auto=format&fit=crop&w=700&q=85",
  },
  {
    id: 6,
    name: "A2 Cow Milk",
    category: "Dairy & Eggs",
    price: 72,
    unit: "1 L",
    rating: 4.9,
    image:
      "https://images.unsplash.com/photo-1563636619-e9143da7973b?auto=format&fit=crop&w=700&q=85",
  },
  {
    id: 7,
    name: "Alphonso Mangoes",
    category: "Fruits",
    price: 180,
    unit: "1 kg",
    rating: 4.9,
    image:
      "https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&w=700&q=85",
  },
  {
    id: 8,
    name: "Green Grapes",
    category: "Fruits",
    price: 85,
    unit: "500 g",
    rating: 4.4,
    image:
      "https://images.unsplash.com/photo-1537640538966-79f369143f8f?auto=format&fit=crop&w=700&q=85",
  },
  {
    id: 9,
    name: "Red Onions",
    category: "Vegetables",
    price: 34,
    unit: "1 kg",
    rating: 4.5,
    image:
      "https://images.unsplash.com/photo-1508747703725-719777637510?auto=format&fit=crop&w=700&q=85",
  },
  {
    id: 10,
    name: "Farm Fresh Eggs",
    category: "Dairy & Eggs",
    price: 96,
    unit: "6 pcs",
    rating: 4.7,
    image:
      "https://images.unsplash.com/photo-1506976785307-8732e854ad03?auto=format&fit=crop&w=700&q=85",
  },
  {
    id: 11,
    name: "Sourdough Bread",
    category: "Bakery",
    price: 90,
    unit: "400 g",
    rating: 4.6,
    image:
    "https://khamerahouse.com/cdn/shop/products/PlainSourdough1.jpg?v=1734450286&width=1946",
  },
  {
    id: 12,
    name: "Roasted Almonds",
    category: "Snacks",
    price: 145,
    unit: "200 g",
    rating: 4.3,
    image:
      "https://images.unsplash.com/photo-1508061253366-f7da158b6d46?auto=format&fit=crop&w=700&q=85",
  },
  {
    id: 13,
    name: "Juicy Oranges",
    category: "Fruits",
    price: 75,
    unit: "1 kg",
    rating: 4.5,
    image:
      "https://images.unsplash.com/photo-1547514701-42782101795e?auto=format&fit=crop&w=700&q=85",
  },
  {
    id: 14,
    name: "Green Capsicum",
    category: "Vegetables",
    price: 42,
    unit: "500 g",
    rating: 4.2,
    image:
      "https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?auto=format&fit=crop&w=700&q=85",
  },
  {
    id: 15,
    name: "Strawberry Yogurt",
    category: "Dairy & Eggs",
    price: 45,
    unit: "400 g",
    rating: 4.4,
    image:
      "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=700&q=85",
  },
  {
    id: 16,
    name: "Multigrain Loaf",
    category: "Bakery",
    price: 65,
    unit: "400 g",
    rating: 4.1,
    image:
      "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=700&q=85",
  },
  {
    id: 17,
    name: "Salted Potato Chips",
    category: "Snacks",
    price: 35,
    unit: "150 g",
    rating: 4.2,
    image:
      "https://images.unsplash.com/photo-1566478989037-eec170784d0b?auto=format&fit=crop&w=700&q=85",
  },
  {
    id: 18,
    name: "Tender Coconut Water",
    category: "Beverages",
    price: 55,
    unit: "300 ml",
    rating: 4.7,
    image:
    "https://c.ndtvimg.com/2024-05/4mcov1bg_coconut-water-_625x300_11_May_24.jpg?im=FeatureCrop%2Calgorithm%3Ddnn%2Cwidth%3D620%2Cheight%3D350",
  },
  {
    id: 19,
    name: "Sweet Pineapple",
    category: "Fruits",
    price: 89,
    unit: "1 pc",
    rating: 4.3,
    image:
      "https://images.unsplash.com/photo-1550258987-190a2d41a8ba?auto=format&fit=crop&w=700&q=85",
  },
  {
    id: 20,
    name: "Baby Spinach",
    category: "Vegetables",
    price: 32,
    unit: "200 g",
    rating: 4.4,
    image:
      "https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&w=700&q=85",
  },
  {
    id: 21,
    name: "Cheddar Cheese",
    category: "Dairy & Eggs",
    price: 115,
    unit: "200 g",
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?auto=format&fit=crop&w=700&q=85",
  },
  {
    id: 22,
    name: "Butter Croissants",
    category: "Bakery",
    price: 120,
    unit: "4 pcs",
    rating: 4.6,
    image:
      "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=700&q=85",
  },
  {
    id: 23,
    name: "Classic Oat Cookies",
    category: "Snacks",
    price: 68,
    unit: "200 g",
    rating: 4.2,
    image:
      "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=700&q=85",
  },
  {
    id: 24,
    name: "Fresh Lemonade",
    category: "Beverages",
    price: 60,
    unit: "500 ml",
    rating: 4.5,
    image:
    "https://images.rawpixel.com/image_social_landscape/cHJpdmF0ZS9sci9pbWFnZXMvd2Vic2l0ZS8yMDI0LTAxL3dvcmxkZmFjZXNsYWJfcGhvdG9fb2ZfZ2xhc3Nfb2ZfbGVtb25hZGVfb25fd2hpdGVfdGFibGVfbWluaW1hbF9mZjZkYjc2Zi0wMmUzLTRiMWUtOWU5OC1kNjAzOGZkNjE5ZjhfMS5qcGc.jpg" ,
  },
  {
    id: 25,
    name: "Pomegranate",
    category: "Fruits",
    price: 110,
    unit: "500 g",
    rating: 4.6,
    image:
      "https://images.unsplash.com/photo-1541344999736-83eca272f6fc?auto=format&fit=crop&w=700&q=85",
  },
  {
    id: 26,
    name: "English Cucumbers",
    category: "Vegetables",
    price: 28,
    unit: "500 g",
    rating: 4.2,
    image:
      "https://images.unsplash.com/photo-1604977042946-1eecc30f269e?auto=format&fit=crop&w=700&q=85",
  },
  {
    id: 27,
    name: "Greek Yogurt",
    category: "Dairy & Eggs",
    price: 78,
    unit: "400 g",
    rating: 4.7,
    image:
      "https://images.unsplash.com/photo-1571212515416-fef01fc43637?auto=format&fit=crop&w=700&q=85",
  },
  {
    id: 28,
    name: "Chocolate Muffins",
    category: "Bakery",
    price: 85,
    unit: "2 pcs",
    rating: 4.4,
    image:
      "https://images.unsplash.com/photo-1607958996333-41aef7caefaa?auto=format&fit=crop&w=700&q=85",
  },
  {
    id: 29,
    name: "Masala Makhana",
    category: "Snacks",
    price: 75,
    unit: "80 g",
    rating: 4.3,
    image:
    "https://snapcalorie-webflow-website.s3.us-east-2.amazonaws.com/media/food_pics_v2/medium/masala_phool_makana.jpg",
  },
  {
    id: 30,
    name: "Cold Brew Coffee",
    category: "Beverages",
    price: 125,
    unit: "250 ml",
    rating: 4.6,
    image:
      "https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=700&q=85",
  },
  {
    id: 31,
    name: "Green Pears",
    category: "Fruits",
    price: 95,
    unit: "500 g",
    rating: 4.2,
    image:
      "https://images.unsplash.com/photo-1514756331096-242fdeb70d4a?auto=format&fit=crop&w=700&q=85",
  },
  {
    id: 32,
    name: "Sweet Corn",
    category: "Vegetables",
    price: 38,
    unit: "2 pcs",
    rating: 4.5,
    image:
      "https://images.unsplash.com/photo-1551754655-cd27e38d2076?auto=format&fit=crop&w=700&q=85",
  },
  {
    id: 33,
    name: "Paneer",
    category: "Dairy & Eggs",
    price: 92,
    unit: "200 g",
    rating: 4.6,
    image:
      "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=700&q=85",
  },
  {
    id: 34,
    name: "Garlic Baguette",
    category: "Bakery",
    price: 70,
    unit: "250 g",
    rating: 4.3,
    image:
      "https://images.unsplash.com/photo-1549931319-a545dcf3bc73?auto=format&fit=crop&w=700&q=85",
  },
  {
    id: 35,
    name: "Trail Mix",
    category: "Snacks",
    price: 130,
    unit: "200 g",
    rating: 4.5,
    image:
    "https://tropicalnutsbrasil.com/__l5e/assets-v1/180db7ce-51a1-48e6-b8ab-e8682ecd73dc/bowl.png",
  },
  {
    id: 36,
    name: "Orange Juice",
    category: "Beverages",
    price: 88,
    unit: "1 L",
    rating: 4.4,
    image:
      "https://images.unsplash.com/photo-1600271886742-f049cd451bba?auto=format&fit=crop&w=700&q=85",
  },
  {
    id: 37,
    name: "Watermelon",
    category: "Fruits",
    price: 65,
    unit: "1 pc",
    rating: 4.4,
    image:
    "https://images.unsplash.com/photo-1563114773-84221bd62daa?auto=format&fit=crop&w=700&q=85",
  },
  {
    id: 38,
    name: "Red Bell Peppers",
    category: "Vegetables",
    price: 52,
    unit: "500 g",
    rating: 4.5,
    image:
      "https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?auto=format&fit=crop&w=700&q=85",
  },
  {
    id: 39,
    name: "Vanilla Ice Cream",
    category: "Dairy & Eggs",
    price: 145,
    unit: "500 ml",
    rating: 4.8,
    image:
    "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=700&q=85",
  },
  {
    id: 40,
    name: "Cinnamon Rolls",
    category: "Bakery",
    price: 110,
    unit: "2 pcs",
    rating: 4.7,
    image:
      "https://images.unsplash.com/photo-1509365465985-25d11c17e812?auto=format&fit=crop&w=700&q=85",
  },
  {
    id: 41,
    name: "Dark Chocolate",
    category: "Snacks",
    price: 99,
    unit: "100 g",
    rating: 4.6,
    image:
      "https://images.unsplash.com/photo-1511381939415-e44015466834?auto=format&fit=crop&w=700&q=85",
  },
  {
    id: 42,
    name: "Sparkling Water",
    category: "Beverages",
    price: 40,
    unit: "750 ml",
    rating: 4.2,
    image:
      "https://images.unsplash.com/photo-1523362628745-0c100150b504?auto=format&fit=crop&w=700&q=85",
  },
  {
    id: 43,
    name: "Blueberries",
    category: "Fruits",
    price: 150,
    unit: "125 g",
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1498557850523-fd3d118b962e?auto=format&fit=crop&w=700&q=85",
  },
  {
    id: 44,
    name: "Cauliflower",
    category: "Vegetables",
    price: 44,
    unit: "1 pc",
    rating: 4.1,
    image:
      "https://images.unsplash.com/photo-1568584711075-3d021a7c3ca3?auto=format&fit=crop&w=700&q=85",
  },
  {
    id: 45,
    name: "Fresh Kiwi",
    category: "Fruits",
    price: 75,
    unit: "2 pcs",
    rating: 4.5,
    image:
      "https://images.unsplash.com/photo-1585059895524-72359e06133a?auto=format&fit=crop&w=700&q=85",
  },
  {
    id: 46,
    name: "Carrots",
    category: "Vegetables",
    price: 40,
    unit: "500 g",
    rating: 4.4,
    image:
      "https://images.unsplash.com/photo-1445282768818-728615cc910a?auto=format&fit=crop&w=700&q=85",
  },
  {
    id: 47,
    name: "Sea Salt Popcorn",
    category: "Snacks",
    price: 48,
    unit: "100 g",
    rating: 4.3,
    image:
      "https://images.unsplash.com/photo-1578849278619-e73505e9610f?auto=format&fit=crop&w=700&q=85",
  },
  {
    id: 48,
    name: "Black Plums",
    category: "Fruits",
    price: 95,
    unit: "500 g",
    rating: 4.4,
    image:
      "https://images.unsplash.com/photo-1562376552-0d160a2f238d?auto=format&fit=crop&w=700&q=85",
  },
];

const categories = [
  { name: "Fruits", count: 12 },
  { name: "Vegetables", count: 10 },
  { name: "Dairy & Eggs", count: 8 },
  { name: "Bakery", count: 6 },
  { name: "Snacks", count: 7 },
  { name: "Beverages", count: 5 },
];

const ratingFilters = [
  { label: "4 & above", value: 4, count: 24 },
  { label: "3 & above", value: 3, count: 36 },
  { label: "2 & above", value: 2, count: 40 },
];

function Icon({ name, size = 20 }) {
  const paths = {
    heart: (
      <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />
    ),
    user: (
      <>
        <circle cx="12" cy="8" r="4" />
        <path d="M5 21a7 7 0 0 1 14 0" />
      </>
    ),
    cart: (
      <>
        <path d="M3 3h2l2.4 12.2a2 2 0 0 0 2 1.6h8.8a2 2 0 0 0 2-1.6L22 7H6" />
        <circle cx="10" cy="21" r="1" />
        <circle cx="18" cy="21" r="1" />
      </>
    ),
    search: (
      <>
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-4-4" />
      </>
    ),
    chevron: <path d="m7 10 5 5 5-5" />,
    arrowLeft: <path d="m15 18-6-6 6-6" />,
    arrowRight: <path d="m9 18 6-6-6-6" />,
  };

  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[name]}
    </svg>
  );
}

function ProductsPage() {
  const { addToCart: addProductToCart } = useCart();
  const { addToWishlist, removeFromWishlist, isWishlisted } = useWishlist();
  const [searchParams] = useSearchParams();
  const querySearch = searchParams.get("search") || "";
  const queryCategory = searchParams.get("category");
  const [search] = useState(querySearch);
  const [selectedCategories, setSelectedCategories] = useState(
    queryCategory &&
      categories.some((category) => category.name === queryCategory)
      ? [queryCategory]
      : [],
  );
  const [maxPrice, setMaxPrice] = useState(500);
  const [minRating, setMinRating] = useState(0);
  const [sortBy, setSortBy] = useState("popularity");
  const [page, setPage] = useState(1);
  const [addedToCart, setAddedToCart] = useState([]);

  const filteredProducts = useMemo(() => {
    const matching = products.filter((product) => {
      const matchesSearch = product.name
        .toLowerCase()
        .includes(search.toLowerCase());
      const matchesCategory =
        selectedCategories.length === 0 ||
        selectedCategories.includes(product.category);
      return (
        matchesSearch &&
        matchesCategory &&
        product.price <= maxPrice &&
        product.rating >= minRating
      );
    });

    if (sortBy === "price-low")
      return [...matching].sort((a, b) => a.price - b.price);
    if (sortBy === "price-high")
      return [...matching].sort((a, b) => b.price - a.price);
    if (sortBy === "name")
      return [...matching].sort((a, b) => a.name.localeCompare(b.name));
    return matching;
  }, [search, selectedCategories, maxPrice, minRating, sortBy]);

  const pageCount = Math.max(1, Math.ceil(filteredProducts.length / 12));
  const currentPage = Math.min(page, pageCount);
  const visibleProducts = filteredProducts.slice(
    (currentPage - 1) * 12,
    currentPage * 12,
  );
  const startItem =
    filteredProducts.length === 0 ? 0 : (currentPage - 1) * 12 + 1;
  const endItem = Math.min(currentPage * 12, filteredProducts.length);

  function toggleCategory(category) {
    setPage(1);
    setSelectedCategories((current) =>
      current.includes(category)
        ? current.filter((item) => item !== category)
        : [...current, category],
    );
  }

  function toggleFavorite(product) {
    if (isWishlisted(product.id)) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  }

  function addToCart(productId) {
    const product = products.find((item) => item.id === productId);
    if (!product) return;

    addProductToCart(product);

    setAddedToCart((current) =>
      current.includes(productId) ? current : [...current, productId],
    );
  }

  return (
    <div className="storefront">
      <main className="catalog-shell">
        <div className="breadcrumb">
          <Link to="/">Home</Link>
          <span>/</span>
          <span>Products</span>
        </div>

        <div className="catalog-layout">
          <aside className="filters" aria-label="Product filters">
            <div className="filter-heading-row">
              <h2>Filters</h2>
              {(selectedCategories.length > 0 ||
                minRating > 0 ||
                maxPrice < 500) && (
                <button
                  type="button"
                  className="clear-filters"
                  onClick={() => {
                    setSelectedCategories([]);
                    setMinRating(0);
                    setMaxPrice(500);
                    setPage(1);
                  }}
                >
                  Clear
                </button>
              )}
            </div>
            <section className="filter-section" id="categories">
              <h3>Categories</h3>
              <div className="filter-options">
                {categories.map((category) => (
                  <label className="check-row" key={category.name}>
                    <input
                      type="checkbox"
                      checked={selectedCategories.includes(category.name)}
                      onChange={() => toggleCategory(category.name)}
                    />
                    <span>{category.name}</span>
                    <span className="option-count">({category.count})</span>
                  </label>
                ))}
              </div>
            </section>

            <section className="filter-section price-section">
              <div className="section-title-row">
                <h3>Price Range</h3>
                <span className="price-current">₹{maxPrice}</span>
              </div>
              <input
                className="price-slider"
                type="range"
                min="0"
                max="500"
                step="10"
                value={maxPrice}
                aria-label="Maximum price"
                onChange={(event) => {
                  setMaxPrice(Number(event.target.value));
                  setPage(1);
                }}
              />
              <div className="price-labels">
                <span>₹0</span>
                <span>₹500</span>
              </div>
            </section>

            <section className="filter-section rating-section">
              <h3>Rating</h3>
              <div className="filter-options">
                {ratingFilters.map((rating) => (
                  <label className="rating-row" key={rating.value}>
                    <input
                      type="radio"
                      name="rating"
                      checked={minRating === rating.value}
                      onChange={() => {
                        setMinRating(rating.value);
                        setPage(1);
                      }}
                    />
                    <span className="stars" aria-hidden="true">
                      ★
                    </span>
                    <span>{rating.label}</span>
                    <span className="option-count">({rating.count})</span>
                  </label>
                ))}
              </div>
            </section>
          </aside>

          <section className="product-area" id="products">
            <div className="products-heading">
              <div>
                <h1>All Products</h1>
                <p className="results-count">
                  Showing {startItem} – {endItem} of {filteredProducts.length}{" "}
                  products
                </p>
              </div>
              <label className="sort-control">
                <span>Sort by:</span>
                <select
                  value={sortBy}
                  onChange={(event) => {
                    setSortBy(event.target.value);
                    setPage(1);
                  }}
                  aria-label="Sort products"
                >
                  <option value="popularity">Popularity</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="name">Name</option>
                </select>
                <Icon name="chevron" size={15} />
              </label>
            </div>

            {visibleProducts.length > 0 ? (
              <div className="product-grid">
                {visibleProducts.map((product) => (
                  <article className="product-card" key={product.id}>
                    <div className="product-image-wrap">
                      <Link to={`/product/${product.id}`} className="product-details-link">
  <img src={product.image} alt={product.name} loading="lazy" />
</Link>
                      {product.badge && (
                        <span className="sale-badge">{product.badge}</span>
                      )}
                      <button
                        type="button"
                        className={`favorite-button ${isWishlisted(product.id) ? "is-favorite" : ""}`}
                        aria-label={`${isWishlisted(product.id) ? "Remove" : "Add"} ${product.name} ${isWishlisted(product.id) ? "from" : "to"} wishlist`}
                        onClick={() => toggleFavorite(product)}
                      >
                        <Icon name="heart" size={19} />
                      </button>
                    </div>
                    <div className="product-info">
                      <span className="product-category">
                        {product.category}
                      </span>
                     <h2>
  <Link to={`/product/${product.id}`} className="product-name-link">
    {product.name}
  </Link>
</h2>
                      <p className="product-unit">{product.unit}</p>
                      <div className="product-price">
                        <strong>₹{product.price}</strong>
                        {product.oldPrice && <del>₹{product.oldPrice}</del>}
                      </div>
                      <button
                        type="button"
                        className="add-button"
                        aria-live="polite"
                        onClick={() => addToCart(product.id)}
                      >
                        {addedToCart.includes(product.id)
                          ? "Added to Cart ✓"
                          : "Add to Cart"}
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="empty-state">
                <span className="empty-icon" aria-hidden="true">
                  🧺
                </span>
                <h2>No products found</h2>
                <p>
                  Try changing your search or filters to find what you need.
                </p>
              </div>
            )}

            {filteredProducts.length > 0 && (
              <nav className="pagination" aria-label="Product pages">
                <button
                  type="button"
                  className="page-arrow"
                  aria-label="Previous page"
                  disabled={currentPage === 1}
                  onClick={() => setPage(currentPage - 1)}
                >
                  <Icon name="arrowLeft" size={18} />
                </button>
                {Array.from({ length: pageCount }, (_, index) => index + 1).map(
                  (pageNumber) => (
                    <button
                      type="button"
                      key={pageNumber}
                      className={`page-number ${pageNumber === currentPage ? "selected" : ""}`}
                      aria-current={
                        pageNumber === currentPage ? "page" : undefined
                      }
                      onClick={() => setPage(pageNumber)}
                    >
                      {pageNumber}
                    </button>
                  ),
                )}
                <button
                  type="button"
                  className="page-arrow"
                  aria-label="Next page"
                  disabled={currentPage === pageCount}
                  onClick={() => setPage(currentPage + 1)}
                >
                  <Icon name="arrowRight" size={18} />
                </button>
              </nav>
            )}
          </section>
        </div>
      </main>
      <footer className="catalog-footer">
  <p>
    FreshCart <span>·</span> Fresh choices, delivered with care.
  </p>
</footer>
    </div>
  );
}


function AppLayout({ children }) {
  return (
    <div className="app-container">
      <Navbar products={products} />

      <main className="main-content">
        {children}
      </main>

      <Footer />
    </div>
  );
}

function HomePage() {
  const { addToCart } = useCart();

  return <Home onAddToCart={addToCart} />;
}

// function CheckoutPage() {
//   return (
//     <div className="app-container">
//       <Navbar />
//       <main className="main-content">
//         <Checkout />
//       </main>
//       <Footer />
//     </div>
//   );
// }

function App() {
  return (
    <WishlistProvider>
      <CartProvider>
        <BrowserRouter>
          <Routes>

            <Route
              path="/"
              element={
                <AppLayout>
                  <HomePage />
                </AppLayout>
              }
            />

            <Route
              path="/products"
              element={
                <AppLayout>
                  <ProductsPage />
                </AppLayout>
              }
            />

            <Route
              path="/categories"
              element={
                <AppLayout>
                  <CategoriesPage />
                </AppLayout>
              }
            />

            <Route
              path="/login"
              element={
                <AppLayout>
                  <Account />
                </AppLayout>
              }
            />

            <Route
              path="/my-account"
              element={
                <AppLayout>
                  <Account />
                </AppLayout>
              }
            />

            <Route
              path="/contact"
              element={
                <AppLayout>
                  <Contact />
                </AppLayout>
              }
            />

            <Route
              path="/offers"
              element={
                <AppLayout>
                  <Offers />
                </AppLayout>
              }
            />

            <Route
              path="/about"
              element={
                <AppLayout>
                  <About />
                </AppLayout>
              }
            />

            <Route
              path="/product/:id"
              element={
                <AppLayout>
                  <ProductDetails products={products} />
                </AppLayout>
              }
            />

            <Route
              path="/cart"
              element={
                <AppLayout>
                  <Cart />
                </AppLayout>
              }
            />

            <Route
              path="/checkout"
              element={
                <AppLayout>
                  <Checkout />
                </AppLayout>
              }
            />

            <Route
              path="/wishlist"
              element={
                <AppLayout>
                  <Wishlist />
                </AppLayout>
              }
            />

            <Route
              path="*"
              element={<Navigate to="/" replace />}
            />

          </Routes>
        </BrowserRouter>
      </CartProvider>
    </WishlistProvider>
  );
}



export default App;