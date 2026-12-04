import { useState } from "react";
import "./Home.css";

/* ================= ICONS ================= */
const Svg = ({ size = 20, children }) => (
    <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
    >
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

/* ================= IMAGE SLOT =================
   Loads /public/images/<file>. If the file is missing,
   a dashed placeholder with the file name is shown instead. */
function ImageSlot({ file, alt }) {
    const [failed, setFailed] = useState(false);

    if (failed) {
        return (
            <div className="img-slot" role="img" aria-label={alt}>
                <span>{file}</span>
            </div>
        );
    }
    return <img src={`/images/${file}`} alt={alt} onError={() => setFailed(true)} />;
}

/* ================= DATA (edit freely) ================= */
const features = [
    { icon: SeedlingIcon, title: "100% Fresh", text: "Farm sourced" },
    { icon: TruckIcon, title: "Same-Day Delivery", text: "At your doorstep" },
    { icon: ShieldIcon, title: "Best Quality", text: "Carefully selected" },
    { icon: HeadsetIcon, title: "24/7 Support", text: "We’re here to help" },
];

const categories = [
    { name: "Fruits", file: "cat-fruits.png" },
    { name: "Vegetables", file: "cat-vegetables.png" },
    { name: "Dairy & Eggs", file: "cat-dairy.png" },
    { name: "Bakery", file: "cat-bakery.png" },
    { name: "Snacks", file: "cat-snacks.png" },
    { name: "Beverages", file: "cat-beverages.png" },
];

const bestsellers = [
    { name: "Red Apples", weight: "500 g", price: 120, old: 140, badge: "15% OFF", file: "apple.png" },
    { name: "Banana (Robusta)", weight: "1 kg", price: 48, file: "banana.png" },
    { name: "Tomatoes", weight: "500 g", price: 30, file: "tomato.png" },
    { name: "Broccoli", weight: "250 g", price: 60, file: "broccoli.png" },
];

/* ================= PRODUCT CARD ================= */
function ProductCard({ p, onAdd }) {
    const [qty, setQty] = useState(1);
    const [liked, setLiked] = useState(false);

    return (
        <article className="product-card">
            {p.badge && <span className="badge">{p.badge}</span>}
            <button
                className={`wish ${liked ? "liked" : ""}`}
                aria-label="Add to wishlist"
                onClick={() => setLiked(!liked)}
            >
                <HeartIcon size={16} />
            </button>

            <div className="product-img">
                <ImageSlot file={p.file} alt={p.name} />
            </div>

            <h3>{p.name}</h3>
            <p className="weight">{p.weight}</p>
            <p className="price">
                <strong>₹{p.price}</strong>
                {p.old && <s>₹{p.old}</s>}
            </p>

            <div className="card-actions">
                <div className="qty">
                    <button onClick={() => setQty(Math.max(1, qty - 1))} aria-label="Decrease quantity">−</button>
                    <span>{qty}</span>
                    <button onClick={() => setQty(qty + 1)} aria-label="Increase quantity">+</button>
                </div>
                <button className="btn btn-sm" onClick={() => onAdd(p, qty)}>Add to Cart</button>
            </div>
        </article>
    );
}

/* ================= HOME PAGE =================
   Optional prop: onAddToCart(product, qty)
   Your friends can pass it from their cart logic. */
export default function Home({ onAddToCart = () => { } }) {
    return (
        <div className="home">
            <main>
                {/* HERO */}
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
                        <ImageSlot file="hero.png" alt="Basket of fresh vegetables and fruits" />
                    </div>
                </section>

                {/* FEATURES STRIP */}
                <section className="features">
                    <div className="container features-inner">
                        {features.map(({ icon: Icon, title, text }) => (
                            <div className="feature" key={title}>
                                <Icon size={30} />
                                <div>
                                    <strong>{title}</strong>
                                    <span>{text}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* SHOP BY CATEGORY */}
                <section className="container section">
                    <h2 className="section-title center"><span>Shop by Category</span></h2>
                    <div className="cat-row">
                        {categories.map((c) => (
                            <a href="/categories" className="cat-tile" key={c.name}>
                                <ImageSlot file={c.file} alt={c.name} />
                                <span>{c.name}</span>
                            </a>
                        ))}
                    </div>
                </section>

                {/* BESTSELLERS */}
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

                {/* WEEKEND DEALS BANNER */}
                <section className="container">
                    <div className="deals">
                        <div className="deals-left">
                            <ImageSlot file="deals-leaf.png" alt="" />
                        </div>
                        <h2 className="deals-title">
                            <span>Weekend</span>
                            <span>Fresh Deals</span>
                        </h2>
                        <div className="deals-offer">
                            <strong>Upto 40% OFF</strong>
                            <p>on selected fruits &amp; vegetables</p>
                            <a href="/offers" className="btn btn-sm">
                                Shop Deals <ArrowIcon size={12} />
                            </a>
                        </div>
                        <div className="deals-right">
                            <ImageSlot file="deals-basket.png" alt="Crate of fresh vegetables" />
                        </div>
                    </div>
                </section>
            </main>
        </div>
    );
}