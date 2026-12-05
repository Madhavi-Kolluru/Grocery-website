
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

import {
  Leaf,
  Heart,
  ShieldCheck,
  Truck,
  Sprout,
  ShoppingBasket,
  ArrowRight,
  CheckCircle2
} from "lucide-react";

import "../styles/About.css";

// by madhu - about page component

function About() {

  // by madhu - why choose us data
  const features = [
    {
      icon: <Leaf size={25} />,
      title: "Fresh & Organic",
      description:
        "We focus on bringing fresh fruits and vegetables to your everyday shopping."
    },
    {
      icon: <ShieldCheck size={25} />,
      title: "Quality Assured",
      description:
        "We care about quality and aim to make every shopping experience reliable."
    },
    {
      icon: <Truck size={25} />,
      title: "Fast Delivery",
      description:
        "Convenient grocery delivery helps make your daily routine easier."
    },
    {
      icon: <Heart size={25} />,
      title: "Customer First",
      description:
        "Your satisfaction matters to us. We are always happy to help."
    }
  ];

  return (
    <>
      <Navbar />

      <main className="about-page">

        {/* by madhu - about hero section */}
        <section className="about-hero">

          <div className="about-hero-content">

            <span className="about-label">
              <Leaf size={15} />
              ABOUT FRESHMART
            </span>

            <h1>
              Bringing Freshness <br />
              <span>Closer to You!</span>
            </h1>

            <p>
              At FreshMart, we believe that healthy living begins
              with fresh food. Our goal is to make everyday grocery
              shopping simple, convenient and enjoyable.
            </p>

            <a href="#our-story" className="about-hero-btn">
              Discover Our Story
              <ArrowRight size={17} />
            </a>

            <div className="about-hero-points">
              <span>
                <CheckCircle2 size={16} />
                Fresh Choices
              </span>

              <span>
                <CheckCircle2 size={16} />
                Quality Products
              </span>
            </div>

          </div>

          <div className="about-hero-image">

            <img
              src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1100&q=85"
              alt="Fresh fruits and vegetables"
            />

            <div className="about-image-badge">
              <Sprout size={24} />
              <div>
                <strong>Choose Fresh</strong>
                <span>Live Healthy Every Day</span>
              </div>
            </div>

          </div>

        </section>

        {/* by madhu - our story */}
        <section className="about-story" id="our-story">

          <div className="about-story-image">

            <img
              src="https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=900&q=85"
              alt="Healthy fresh green vegetables"
            />

            <div className="story-image-decoration">
              <Leaf size={34} />
              <span>Freshness in Every Basket</span>
            </div>

          </div>

          <div className="about-story-content">

            <span className="about-section-label">
              OUR STORY
            </span>

            <h2>
              A Little More Freshness,
              <span> A Lot More Happiness.</span>
            </h2>

            <p>
              FreshMart is built around a simple idea: making fresh
              and everyday grocery essentials easier to find and
              shop for.
            </p>

            <p>
              We understand how important good food is in everyday
              life. That's why we aim to bring together fresh produce,
              quality groceries and a convenient shopping experience
              in one place.
            </p>

            <p>
              From your daily vegetables to your favourite grocery
              essentials, FreshMart is here to make shopping simpler
              for you and your family.
            </p>

            <a href="/products" className="about-text-link">
              Explore Our Products
              <ArrowRight size={17} />
            </a>

          </div>

        </section>

        {/* by madhu - mission and vision */}
        <section className="about-purpose">

          <div className="purpose-card mission-card">

            <div className="purpose-icon">
              <Sprout size={29} />
            </div>

            <span>OUR MISSION</span>

            <h2>Making Fresh Living Easier</h2>

            <p>
              Our mission is to make quality groceries and fresh
              food more convenient and accessible through a simple
              and enjoyable shopping experience.
            </p>

          </div>

          <div className="purpose-card vision-card">

            <div className="purpose-icon">
              <Heart size={29} />
            </div>

            <span>OUR VISION</span>

            <h2>A Healthier Everyday Lifestyle</h2>

            <p>
              Our vision is to become a trusted everyday grocery
              shopping destination where freshness, quality and
              customer happiness come first.
            </p>

          </div>

        </section>

        {/* by madhu - why choose us */}
        <section className="about-features">

          <div className="about-heading">

            <span>WHY FRESHMART?</span>

            <h2>
              What Makes Us <span>Different?</span>
            </h2>

            <p>
              We make everyday grocery shopping more convenient
              with freshness and care at every step.
            </p>

          </div>

          <div className="about-features-grid">

            {features.map((feature, index) => (

              <div className="about-feature-card" key={index}>

                <div className="about-feature-icon">
                  {feature.icon}
                </div>

                <h3>{feature.title}</h3>

                <p>{feature.description}</p>

              </div>

            ))}

          </div>

        </section>

        {/* by madhu - healthy lifestyle banner */}
        <section className="about-banner">

          <div className="about-banner-content">

            <span>FRESH FOOD. BETTER DAYS.</span>

            <h2>
              Your Everyday Freshness
              <br />
              Starts With FreshMart!
            </h2>

            <p>
              Fill your basket with fresh choices and make
              every meal a little more special.
            </p>

            <a href="/products">
              Start Shopping
              <ArrowRight size={17} />
            </a>

          </div>

          <div className="about-banner-icon">
            <ShoppingBasket size={85} />
          </div>

        </section>

      </main>

      <Footer />
    </>
  );
}

export default About;
