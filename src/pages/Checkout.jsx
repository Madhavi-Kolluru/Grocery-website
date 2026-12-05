
import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import {
  MapPin,
  Truck,
  ShieldCheck,
  Trash2,
  Minus,
  Plus,
  ShoppingBag,
  ArrowRight,
  Tag,
  CheckCircle2
} from "lucide-react";
import "../styles/Checkout.css";

// by madhu - checkout page

function Checkout() {

  // by madhu - sample cart products
  const [cartItems, setCartItems] = useState([
    {
      id: 1,
      name: "Fresh Red Tomatoes",
      category: "Fresh Vegetables",
      price: 40,
      quantity: 2,
      image: "https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=300"
    },
    {
      id: 2,
      name: "Fresh Green Broccoli",
      category: "Fresh Vegetables",
      price: 65,
      quantity: 1,
      image: "https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=300"
    },
    {
      id: 3,
      name: "Fresh Organic Apples",
      category: "Fresh Fruits",
      price: 120,
      quantity: 2,
      image: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=300"
    }
  ]);

  // by madhu - delivery form state
  const [address, setAddress] = useState({
    name: "",
    phone: "",
    email: "",
    house: "",
    city: "",
    pincode: ""
  });

  const [payment, setPayment] = useState("cod");
  const [coupon, setCoupon] = useState("");
  const [couponMessage, setCouponMessage] = useState("");

  // by madhu - update product quantity
  const updateQuantity = (id, change) => {
    setCartItems((items) =>
      items.map((item) =>
        item.id === id
          ? { ...item, quantity: Math.max(1, item.quantity + change) }
          : item
      )
    );
  };

  // by madhu - delete product from cart
  const deleteItem = (id) => {
    setCartItems((items) => items.filter((item) => item.id !== id));
  };

  // by madhu - calculate subtotal
  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const delivery = subtotal === 0 || subtotal >= 499 ? 0 : 40;
  const total = subtotal + delivery;

  // by madhu - handle address inputs
  const handleAddressChange = (e) => {
    setAddress({
      ...address,
      [e.target.name]: e.target.value
    });
  };

  // by madhu - apply demo coupon
  const applyCoupon = () => {
    if (coupon.trim().toUpperCase() === "FRESH10") {
      setCouponMessage("Coupon applied successfully! 10% discount.");
    } else {
      setCouponMessage("Enter a valid coupon code.");
    }
  };

  // by madhu - place order
  const placeOrder = (e) => {
    e.preventDefault();

    if (cartItems.length === 0) {
      alert("Your cart is empty.");
      return;
    }

    alert("Your demo order has been placed successfully!");
  };

  return (
    <>
    

      <main className="checkout-page">

        {/* by madhu - checkout heading */}
        <section className="checkout-heading">
          <span>FRESHMART / CHECKOUT</span>
          <h1>Complete Your <strong>Order</strong></h1>
          <p>Just a few more steps to get your fresh groceries delivered.</p>

          <div className="checkout-progress">
            <div className="progress-step active">
              <span>1</span>
              <p>Shopping Cart</p>
            </div>
            <div className="progress-line active"></div>
            <div className="progress-step active">
              <span>2</span>
              <p>Checkout</p>
            </div>
            <div className="progress-line"></div>
            <div className="progress-step">
              <span>3</span>
              <p>Confirmation</p>
            </div>
          </div>
        </section>

        <form className="checkout-layout" onSubmit={placeOrder}>

          <div className="checkout-main">

            {/* by madhu - delivery details */}
            <section className="checkout-card">
              <div className="checkout-card-title">
                <span className="checkout-icon">
                  <MapPin size={21} />
                </span>
                <div>
                  <h2>Delivery Information</h2>
                  <p>Where should we deliver your order?</p>
                </div>
              </div>

              <div className="checkout-form-grid">
                <input
                  name="name"
                  placeholder="Full Name"
                  value={address.name}
                  onChange={handleAddressChange}
                  required
                />

                <input
                  name="phone"
                  type="tel"
                  placeholder="Phone Number"
                  value={address.phone}
                  onChange={handleAddressChange}
                  required
                />

                <input
                  name="email"
                  type="email"
                  placeholder="Email Address"
                  value={address.email}
                  onChange={handleAddressChange}
                  required
                />

                <input
                  name="house"
                  placeholder="House / Street Address"
                  value={address.house}
                  onChange={handleAddressChange}
                  required
                />

                <input
                  name="city"
                  placeholder="City"
                  value={address.city}
                  onChange={handleAddressChange}
                  required
                />

                <input
                  name="pincode"
                  placeholder="PIN Code"
                  value={address.pincode}
                  onChange={handleAddressChange}
                  required
                />
              </div>
            </section>

            {/* by madhu - cart products */}
            <section className="checkout-card">
              <div className="checkout-card-title">
                <span className="checkout-icon">
                  <ShoppingBag size={21} />
                </span>
                <div>
                  <h2>Your Order Items</h2>
                  <p>{cartItems.length} products in your order</p>
                </div>
              </div>

              {cartItems.length === 0 ? (
                <div className="checkout-empty">
                  <ShoppingBag size={38} />
                  <h3>Your cart is empty</h3>
                  <a href="/products">Continue Shopping</a>
                </div>
              ) : (
                <div className="checkout-items">
                  {cartItems.map((item) => (
                    <div className="checkout-item" key={item.id}>
                      <img src={item.image} alt={item.name} />

                      <div className="checkout-item-details">
                        <h3>{item.name}</h3>
                        <p>{item.category}</p>
                        <strong>₹{item.price}</strong>
                      </div>

                      <div className="checkout-item-actions">
                        <div className="quantity-control">
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.id, -1)}
                            aria-label="Decrease quantity"
                          >
                            <Minus size={14} />
                          </button>

                          <span>{item.quantity}</span>

                          <button
                            type="button"
                            onClick={() => updateQuantity(item.id, 1)}
                            aria-label="Increase quantity"
                          >
                            <Plus size={14} />
                          </button>
                        </div>

                        <button
                          type="button"
                          className="checkout-delete"
                          onClick={() => deleteItem(item.id)}
                        >
                          <Trash2 size={16} />
                          Delete
                        </button>
                      </div>

                      <div className="checkout-item-total">
                        ₹{item.price * item.quantity}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>

            {/* by madhu - payment options */}
            <section className="checkout-card">
              <div className="checkout-card-title">
                <span className="checkout-icon">
                  <ShieldCheck size={21} />
                </span>
                <div>
                  <h2>Payment Method</h2>
                  <p>Select your preferred payment option.</p>
                </div>
              </div>

              <div className="payment-options">
                <label className={payment === "cod" ? "selected" : ""}>
                  <input
                    type="radio"
                    value="cod"
                    checked={payment === "cod"}
                    onChange={(e) => setPayment(e.target.value)}
                  />
                  <span>
                    <strong>Cash on Delivery</strong>
                    <small>Pay when your order arrives</small>
                  </span>
                </label>

                <label className={payment === "online" ? "selected" : ""}>
                  <input
                    type="radio"
                    value="online"
                    checked={payment === "online"}
                    onChange={(e) => setPayment(e.target.value)}
                  />
                  <span>
                    <strong>Online Payment</strong>
                    <small>UPI, Cards and Net Banking</small>
                  </span>
                </label>
              </div>
            </section>

          </div>

          {/* by madhu - order summary */}
          <aside className="checkout-summary">
            <h2>Order Summary</h2>

            <div className="summary-product-count">
              {cartItems.reduce((sum, item) => sum + item.quantity, 0)} items
            </div>

            <div className="coupon-box">
              <label>
                <Tag size={16} /> Have a coupon?
              </label>

              <div className="coupon-input">
                <input
                  value={coupon}
                  onChange={(e) => setCoupon(e.target.value)}
                  placeholder="Enter coupon code"
                />
                <button type="button" onClick={applyCoupon}>
                  Apply
                </button>
              </div>

              {couponMessage && (
                <p className="coupon-message">{couponMessage}</p>
              )}
            </div>

            <div className="summary-divider"></div>

            <div className="summary-row">
              <span>Subtotal</span>
              <strong>₹{subtotal}</strong>
            </div>

            <div className="summary-row">
              <span>Delivery Fee</span>
              <strong>{delivery === 0 ? "FREE" : `₹${delivery}`}</strong>
            </div>

            <div className="summary-row savings">
              <span>Delivery Savings</span>
              <strong>₹{delivery === 0 ? 40 : 0}</strong>
            </div>

            <div className="summary-divider"></div>

            <div className="summary-total">
              <span>Total Amount</span>
              <strong>₹{total}</strong>
            </div>

            <button
              type="submit"
              className="place-order-btn"
              disabled={cartItems.length === 0}
            >
              Place Order <ArrowRight size={18} />
            </button>

            <div className="checkout-security">
              <ShieldCheck size={18} />
              <span>Safe and secure checkout</span>
            </div>

            <div className="checkout-delivery-note">
              <Truck size={21} />
              <span>Free delivery on orders above ₹499</span>
            </div>
          </aside>

        </form>
      </main>

   
    </>
  );
}

export default Checkout;
