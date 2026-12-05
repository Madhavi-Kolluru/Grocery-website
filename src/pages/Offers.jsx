
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

import {
  Tag,
  Clock,
  ShoppingBasket,
  ArrowRight,
  Percent,
  Leaf
} from "lucide-react";

import "../styles/Offers.css";

// by madhu - offers page

function Offers() {

  // by madhu - offers data
  const offers = [
    {
      id: 1,
      title: "Fresh Vegetables",
      description: "Get fresh and organic vegetables for your daily needs.",
      discount: "30% OFF",
      oldPrice: "₹199",
      newPrice: "₹139",
      image: "photo-1540420773420-3366772f4999",
      tag: "Best Seller",
      code: "VEG30"
    },
    {
      id: 2,
      title: "Fresh Fruits Combo",
      description: "Enjoy a delicious combination of seasonal fresh fruits.",
      discount: "25% OFF",
      oldPrice: "₹399",
      newPrice: "₹299",
      image: "photo-1610832958506-aa56368176cf",
      tag: "Popular",
      code: "FRUIT25"
    },
    {
      id: 3,
      title: "Daily Dairy Essentials",
      description: "Your everyday dairy products at special prices.",
      discount: "20% OFF",
      oldPrice: "₹250",
      newPrice: "₹200",
      image: "photo-1628088062854-d1870b4553da",
      tag: "Limited Deal",
      code: "DAIRY20"
    },
    {
      id: 4,
      title: "Healthy Grocery Pack",
      description: "Stock your kitchen with everyday grocery essentials.",
      discount: "35% OFF",
      oldPrice: "₹599",
      newPrice: "₹389",
      image: "photo-1542838132-92c53300491e",
      tag: "Hot Deal",
      code: "GROCERY35"
    }
  ];

  return (
    <>
      <Navbar />

      <main className="offers-page">

        {/* by madhu - hero banner */}
        <section className="offers-hero">

          <div className="offers-hero-content">
            <span className="offers-eyebrow">
              <Tag size={15} />
              FRESH DEALS JUST FOR YOU
            </span>

            <h1>
              Fresh Savings, <br />
              <span>Happier Living!</span>
            </h1>

            <p>
              Discover amazing deals on fresh fruits, vegetables
              and everyday groceries. Shop more and save more!
            </p>

            <a href="#special-offers" className="offers-hero-btn">
              Explore Offers
              <ArrowRight size={17} />
            </a>

            <div className="offers-highlight">
              <strong>UP TO 50% OFF</strong>
              <span>On selected grocery essentials</span>
            </div>
          </div>

          <div className="offers-hero-image">
            <img
              src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1000&q=85"
              alt="Fresh vegetables and groceries"
            />

            <div className="hero-discount-circle">
              <span>UP TO</span>
              <strong>50%</strong>
              <span>OFF</span>
            </div>
          </div>

        </section>

        {/* by madhu - benefits */}
        <section className="offers-benefits">

          <div className="offer-benefit">
            <ShoppingBasket size={24} />
            <div>
              <h3>Great Deals</h3>
              <p>Save on everyday essentials</p>
            </div>
          </div>

          <div className="offer-benefit">
            <Leaf size={24} />
            <div>
              <h3>Fresh Products</h3>
              <p>Quality you can trust</p>
            </div>
          </div>

          <div className="offer-benefit">
            <Percent size={24} />
            <div>
              <h3>Special Discounts</h3>
              <p>More savings every day</p>
            </div>
          </div>

        </section>

        {/* by madhu - offer cards */}
        <section className="special-offers" id="special-offers">

          <div className="offers-section-heading">
            <span>DON'T MISS OUT</span>
            <h2>Today's Special Offers</h2>
            <p>
              Grab your favourite groceries at exciting discounted prices.
            </p>
          </div>

          <div className="offers-grid">

            {offers.map((offer) => (

              <div className="offer-card" key={offer.id}>

                <div className="offer-card-image">

                  <img
                    src={`https://images.unsplash.com/${offer.image}?auto=format&fit=crop&w=700&q=85`}
                    alt={offer.title}
                  />

                  <span className="offer-discount">
                    {offer.discount}
                  </span>

                  <span className="offer-tag">
                    {offer.tag}
                  </span>

                </div>

                <div className="offer-card-content">

                  <h3>{offer.title}</h3>

                  <p>{offer.description}</p>

                  <div className="offer-price">
                    <strong>{offer.newPrice}</strong>
                    <del>{offer.oldPrice}</del>
                  </div>

                  <div className="offer-code">
                    <span>Use code: <strong>{offer.code}</strong></span>
                    <Tag size={16} />
                  </div>

                  <button
                    className="offer-shop-btn"
                    onClick={() => {
                      window.location.href = "/products";
                    }}
                  >
                    Shop Now
                    <ArrowRight size={16} />
                  </button>

                </div>

              </div>

            ))}

          </div>

        </section>

        {/* by madhu - promotional banner */}
        <section className="offers-promo">

          <div className="promo-content">
            <span>MORE FRESHNESS, MORE SAVINGS</span>

            <h2>
              Make Every Grocery <br />
              Shopping Count!
            </h2>

            <p>
              Enjoy special discounts and bring home freshness
              without stretching your budget.
            </p>

            <a href="/products">
              Start Shopping
              <ArrowRight size={17} />
            </a>
          </div>

          <div className="promo-icon">
            <ShoppingBasket size={85} />
          </div>

        </section>

        {/* by madhu - offer note */}
        <section className="offers-note">
          <Clock size={18} />
          <p>
            Offers and discounts are subject to availability.
            Check product details before placing your order.
          </p>
        </section>

      </main>

      <Footer />
    </>
  );
}

export default Offers;
