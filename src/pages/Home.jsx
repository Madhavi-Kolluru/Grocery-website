import { useState } from "react";
import "../styles/Home.css";
import { useWishlist } from "../hooks/useWishlist";
const IMAGES = {
    hero: "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1400&q=85",
    fruits: "https://images.unsplash.com/photo-1610832958506-aa56368176cf?auto=format&fit=crop&w=500&q=80",
    vegetables: "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=500&q=80",
    dairy: "https://images.unsplash.com/photo-1628088062854-d1870b4553da?auto=format&fit=crop&w=500&q=80",
    bakery: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=500&q=80",
    snacks: "https://images.unsplash.com/photo-1599599810694-b5b37304c041?auto=format&fit=crop&w=500&q=80",
    beverages: "https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=500&q=80",
    apple: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?auto=format&fit=crop&w=500&q=80",
    banana: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&w=500&q=80",
    tomato: "https://images.unsplash.com/photo-1546094096-0df4bcaaa337?auto=format&fit=crop&w=500&q=80",
    broccoli: "https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?auto=format&fit=crop&w=500&q=80",
    dealsLeaf: "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=400&q=80",
    dealsBasket: "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1000&q=80",
};

const Svg = ({ size = 20, children }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
        stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"
        strokeLinejoin="round" aria-hidden="true">
        {children}
    </svg>
);

const HeartIcon = ({ size }) => (
    <Svg size={size}>
        <path d="M12 20s-7.5-4.6-9.3-9.1C1.5 7.7 3.4 4.5 6.6 4.5c1.9 0 3.5 1 4.4 2.5.9-1.5 2.5-2.5 4.4-2.5 3.2 0 5.1 3.2 3.9 6.4C19.5 15.4 12 20 12 20z" />
    </Svg>
);
const ArrowIcon = ({ size }) => (
    <Svg size={size}><path d="M5 12h14M13 6l6 6-6 6" /></Svg>
);
const TruckIcon = ({ size }) => (
    <Svg size={size}>
        <path d="M2 6h11v10H2zM13 9h4l3 3v4h-7" />
        <circle cx="6.5" cy="17.5" r="1.8" />
        <circle cx="16.5" cy="17.5" r="1.8" />
    </Svg>
);
const ShieldIcon = ({ size }) => (
    <Svg size={size}>
        <path d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6z" />
        <path d="M8.5 12l2.5 2.5 4.5-5" />
    </Svg>
);
const HeadsetIcon = ({ size }) => (
    <Svg size={size}>
        <path d="M4 14v-2a8 8 0 0116 0v2" />
        <rect x="3" y="14" width="4" height="6" rx="1.5" />
        <rect x="17" y="14" width="4" height="6" rx="1.5" />
        <path d="M19 20c0 1-2 2-5 2" />
    </Svg>
);
const SeedlingIcon = ({ size }) => (
    <Svg size={size}>
        <path d="M12 21v-9" />
        <path d="M12 12C12 8 9 5.5 4 5.5 4 10 7 12 12 12zM12 14c0-3.5 2.5-6 8-6 0 4.5-3 6-8 6z" />
    </Svg>
);

function ImageSlot({ src, alt }) {
    const [failed, setFailed] = useState(false);

    if (!src || failed) {
        return <div className="img-slot" role="img" aria-label={alt}>
            <span>{alt || "Image unavailable"}</span>
        </div>;
    }

    return <img src={src} alt={alt} loading="lazy"
        onError={() => setFailed(true)} />;
}

const features = [
    { icon: SeedlingIcon, title: "100% Fresh", text: "Farm sourced" },
    { icon: TruckIcon, title: "Same-Day Delivery", text: "At your doorstep" },
    { icon: ShieldIcon, title: "Best Quality", text: "Carefully selected" },
    { icon: HeadsetIcon, title: "24/7 Support", text: "We’re here to help" },
];

const categories = [
    { name: "Fruits", img: IMAGES.fruits },
    { name: "Vegetables", img: IMAGES.vegetables },
    { name: "Dairy & Eggs", img: IMAGES.dairy },
    { name: "Bakery", img: IMAGES.bakery },
    { name: "Snacks", img: IMAGES.snacks },
    { name: "Beverages", img: IMAGES.beverages },
];

const bestsellers = [
  {
    id: "home-1",
    name: "Red Apples",
    weight: "500 g",
    price: 120,
    old: 140,
    badge: "15% OFF",
    img: IMAGES.apple,
    image: IMAGES.apple,
  },
  {
    id: "home-2",
    name: "Banana (Robusta)",
    weight: "1 kg",
    price: 48,
    img: IMAGES.banana,
    image: IMAGES.banana,
  },
  {
    id: "home-3",
    name: "Tomatoes",
    weight: "500 g",
    price: 30,
    img: IMAGES.tomato,
    image: IMAGES.tomato,
  },
  {
    id: "home-4",
    name: "Broccoli",
    weight: "250 g",
    price: 60,
    img: IMAGES.broccoli,
    image: IMAGES.broccoli,
  },
  {
    id: "home-5",
    name: "Fresh Oranges",
    weight: "500 g",
    price: 80,
    img: "https://images.unsplash.com/photo-1547514701-42782101795e?auto=format&fit=crop&w=500&q=80",
    image: "https://images.unsplash.com/photo-1547514701-42782101795e?auto=format&fit=crop&w=500&q=80",
  },
    {
    id: "home-6",
    name: "Fresh Carrots",
    weight: "500 g",
    price: 40,
    img: "https://images.unsplash.com/photo-1445282768818-728615cc910a?auto=format&fit=crop&w=500&q=80",
    image: "https://images.unsplash.com/photo-1445282768818-728615cc910a?auto=format&fit=crop&w=500&q=80",
  },
];


function ProductCard({ p, onAdd }) {
    const [qty, setQty] = useState(1);
    const [added, setAdded] = useState(false);

    const {
        addToWishlist,
        removeFromWishlist,
        isWishlisted
    } = useWishlist();

    const liked = isWishlisted(p.id);

    const handleWishlist = () => {
        if (liked) {
            removeFromWishlist(p.id);
        } else {
            addToWishlist(p);
        }
    };

    return (
        <article className="product-card">
            {p.badge && <span className="badge">{p.badge}</span>}

            <button
                className={`wish ${liked ? "liked" : ""}`}
                aria-label={liked ? "Remove from wishlist" : "Add to wishlist"}
                onClick={handleWishlist}
            >
                <HeartIcon size={16} />
            </button>

            <div className="product-img">
                <ImageSlot src={p.img} alt={p.name} />
            </div>

            <h3>{p.name}</h3>
            <p className="weight">{p.weight}</p>

            <p className="price">
                <strong>₹{p.price}</strong>
                {p.old && <s>₹{p.old}</s>}
            </p>

            <div className="card-actions">
                <div className="qty">
                    <button
                        onClick={() => setQty(Math.max(1, qty - 1))}
                        aria-label="Decrease quantity"
                    >
                        −
                    </button>

                    <span>{qty}</span>

                    <button
                        onClick={() => setQty(qty + 1)}
                        aria-label="Increase quantity"
                    >
                        +
                    </button>
                </div>

                <button
                    className={`btn btn-sm ${added ? "added" : ""}`}
                    onClick={() => {
                        onAdd(p, qty);
                        setAdded(true);
                    }}
                >
                    {added ? "✓ Added" : "Add to Cart"}
                </button>
            </div>
        </article>
    );
}


export default function Home({ onAddToCart = () => { } }) {
    return (
        <div className="home">
            <main>
                <section className="hero">
                    <div className="container hero-inner">
                        <div className="hero-copy">
                            <p className="hero-eyebrow">Farm to Your Doorstep</p>
                            <h1>
                                <em>Fresh Groceries for a</em>
                                <span>Healthier Lifestyle</span>
                            </h1>
                            <p className="hero-text">
                                Handpicked fruits, vegetables and daily essentials, delivered fresh and fast.
                            </p>
                            <a href="/products" className="btn">
                                Shop Now <ArrowIcon size={14} />
                            </a>
                        </div>
                    </div>
                    <div className="hero-img">
                        <ImageSlot src={IMAGES.hero} alt="Fresh vegetables and fruits" />
                    </div>
                </section>

                <section className="features">
                    <div className="container features-inner">
                        {features.map(({ icon: Icon, title, text }) => (
                            <div className="feature" key={title}>
                                <Icon size={30} />
                                <div><strong>{title}</strong><span>{text}</span></div>
                            </div>
                        ))}
                    </div>
                </section>

                <section className="container section">
    <h2 className="section-title center">
        <span>Shop by Category</span>
    </h2>

    <div className="cat-row">
        {categories.map((c) => (
            <a href="/categories" className="cat-tile" key={c.name}>
                <ImageSlot src={c.img} alt={c.name} />
                <span>{c.name}</span>
            </a>
        ))}
    </div>
</section>

                <section className="container section">
                    <div className="section-head">
                        <h2 className="section-title">Bestsellers</h2>
                        <a href="/products" className="view-all">
                            View All <ArrowIcon size={13} />
                        </a>
                    </div>
                    <div className="product-grid">
                        {bestsellers.map((p) => (
                            <ProductCard key={p.name} p={p} onAdd={onAddToCart} />
                        ))}
                    </div>
                </section>

                <section className="container deals-section">
                    <div className="deals">
                        <div className="deals-left">
                            {/* <ImageSlot src={IMAGES.dealsLeaf} alt="Fresh green leaves" /> */}
                        </div>
                        <h2 className="deals-title"><span>Weekend</span><span>Fresh Deals</span></h2>
                        <div className="deals-offer">
                            <strong>Upto 40% OFF</strong>
                            <p>on selected fruits &amp; vegetables</p>
                            <a href="/offers" className="btn btn-sm">
                                Shop Deals <ArrowIcon size={12} />
                            </a>
                        </div>
                        <div className="deals-right">
                            <ImageSlot src={IMAGES.dealsBasket} alt="Basket of fresh vegetables" />
                        </div>
                    </div>
                </section>
            </main>
        </div>
    );
}
