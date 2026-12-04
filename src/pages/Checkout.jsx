
import React, { useState, useEffect } from "react";
import "../styles/Checkout.css";

function Checkout() {
  const [cartItems, setCartItems] = useState(() => {
    return JSON.parse(localStorage.getItem("cartItems") || "[]");
  });

  const [addresses, setAddresses] = useState([
    {
      id: 1,
      type: "Home",
      address: "12, Lake View Road, Kolkata - 700029",
      phone: "+91 9876543210",
    },
    {
      id: 2,
      type: "Work",
      address: "Technopolis, Sector V, Kolkata - 700091",
      phone: "",
    },
  ]);

  const [selectedAddress, setSelectedAddress] = useState(1);
  const [showAddressForm, setShowAddressForm] = useState(false);

  const [newAddress, setNewAddress] = useState({
    type: "",
    address: "",
    phone: "",
  });

  useEffect(() => {
    localStorage.setItem("cartItems", JSON.stringify(cartItems));
  }, [cartItems]);

  const increaseQuantity = (id) => {
    setCartItems((items) =>
      items.map((item) =>
        item.id === id
          ? { ...item, quantity: (item.quantity || 1) + 1 }
          : item
      )
    );
  };

  const decreaseQuantity = (id) => {
    setCartItems((items) =>
      items
        .map((item) =>
          item.id === id
            ? { ...item, quantity: (item.quantity || 1) - 1 }
            : item
        )
        .filter((item) => (item.quantity || 1) > 0)
    );
  };

  const deleteProduct = (id) => {
    setCartItems((items) => items.filter((item) => item.id !== id));
  };

  const handleAddAddress = (e) => {
    e.preventDefault();

    const newId = Date.now();

    const addressToAdd = {
      id: newId,
      ...newAddress,
    };

    setAddresses((prev) => [...prev, addressToAdd]);
    setSelectedAddress(newId);

    setNewAddress({
      type: "",
      address: "",
      phone: "",
    });

    setShowAddressForm(false);
  };

  const total = cartItems.reduce(
    (sum, item) =>
      sum + Number(item.price) * (item.quantity || 1),
    0
  );

  return (
    <main className="checkout-page">
      <div className="checkout-container">

        <div className="checkout-breadcrumb">
          Home <span>/</span> Checkout
        </div>

        <div className="checkout-steps">
          <div className="checkout-step active">
            <span className="step-circle">1</span>
            <span>Address</span>
          </div>

          <div className="step-line" />

          <div className="checkout-step">
            <span className="step-circle">2</span>
            <span>Payment</span>
          </div>

          <div className="step-line" />

          <div className="checkout-step">
            <span className="step-circle">3</span>
            <span>Review</span>
          </div>
        </div>

        <div className="checkout-content">

          {/* DELIVERY ADDRESS */}
          <section className="delivery-section">
            <h2>Delivery Address</h2>

            {addresses.map((address) => (
              <div
                key={address.id}
                className={`address-card ${
                  selectedAddress === address.id ? "selected" : ""
                }`}
                onClick={() => setSelectedAddress(address.id)}
              >
                <input
                  type="radio"
                  name="deliveryAddress"
                  checked={selectedAddress === address.id}
                  onChange={() => setSelectedAddress(address.id)}
                />

                <div className="address-details">
                  <h3>{address.type}</h3>
                  <p>{address.address}</p>
                  {address.phone && <p>{address.phone}</p>}
                </div>
              </div>
            ))}

            {/* ADD ADDRESS BUTTON */}
            <button
              type="button"
              className="add-address-btn"
              onClick={() => setShowAddressForm(!showAddressForm)}
            >
              {showAddressForm ? "− Close Form" : "+ Add New Address"}
            </button>

            {/* ADD ADDRESS FORM */}
            {showAddressForm && (
              <form
                className="address-form"
                onSubmit={handleAddAddress}
              >
                <h3>Add New Address</h3>

                <input
                  type="text"
                  placeholder="Address Type (Home / Work)"
                  value={newAddress.type}
                  onChange={(e) =>
                    setNewAddress({
                      ...newAddress,
                      type: e.target.value,
                    })
                  }
                  required
                />

                <textarea
                  placeholder="Enter your full address"
                  value={newAddress.address}
                  onChange={(e) =>
                    setNewAddress({
                      ...newAddress,
                      address: e.target.value,
                    })
                  }
                  required
                />

                <input
                  type="tel"
                  placeholder="Phone Number"
                  value={newAddress.phone}
                  onChange={(e) =>
                    setNewAddress({
                      ...newAddress,
                      phone: e.target.value,
                    })
                  }
                  required
                />

                <button type="submit" className="save-address-btn">
                  Save Address
                </button>
              </form>
            )}
          </section>

          {/* ORDER SUMMARY */}
          <aside className="order-summary">
            <h2>Order Summary</h2>

            {cartItems.length === 0 ? (
              <p className="empty-cart">
                Your cart is empty. Add products to continue.
              </p>
            ) : (
              <div className="summary-products">
                {cartItems.map((item) => (
                  <div className="summary-product" key={item.id}>
                    <img src={item.image} alt={item.name} />

                    <div className="summary-product-info">
                      <h3>{item.name}</h3>
                      <p>₹{item.price}</p>

                      <div className="quantity-controls">
                        <button
                          type="button"
                          onClick={() => decreaseQuantity(item.id)}
                        >
                          −
                        </button>

                        <span>{item.quantity || 1}</span>

                        <button
                          type="button"
                          onClick={() => increaseQuantity(item.id)}
                        >
                          +
                        </button>
                      </div>
                    </div>

                    <div className="product-actions">
                      <strong>
                        ₹
                        {Number(item.price) * (item.quantity || 1)}
                      </strong>

                      <button
                        type="button"
                        className="delete-product"
                        onClick={() => deleteProduct(item.id)}
                        title="Remove product"
                        aria-label={`Remove ${item.name}`}
                      >
                        🗑
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="summary-total">
              <span>Total</span>
              <strong>₹{total}</strong>
            </div>

            <button
              className="continue-payment-btn"
              disabled={
                cartItems.length === 0 || !selectedAddress
              }
            >
              Continue to Payment →
            </button>
          </aside>

        </div>
      </div>
    </main>
  );
}

export default Checkout;
