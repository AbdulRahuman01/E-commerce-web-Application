// src/pages/CheckoutPage.jsx
import React, { useState, useContext } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import { AuthContext } from "../context/AuthContext";
import { OrderContext } from "../context/OrderContext";
import { products } from "../data/products";

const CheckoutPage = () => {
  const { cart } = useContext(CartContext);
  const { user,loading } = useContext(AuthContext);
  const { addOrder } = useContext(OrderContext);

  const navigate = useNavigate();
  const location = useLocation();

  const [form, setForm] = useState({
    address: "",
    phone: "",
    payment: ""
  });

  const [showPayment, setShowPayment] = useState(false);

  const options = [
    { value: "COD", label: "💸 Cash on Delivery (COD)" },
    { value: "UPI", label: "💳 UPI / Digital Wallets" },
    { value: "CARD", label: "🏦 Credit/Debit Card" },
  ];

  const [error, setError] = useState("");

  // Wait for AuthContext to finish loading
if (loading) return null;

// After loading: if no user => redirect
if (!user) {
  navigate("/login");
  return null;
}


  const query = new URLSearchParams(location.search);
  const buyId = query.get("buy");

  let checkoutItems = [];
  if (buyId) {
    const product = products.find((p) => String(p.id) === String(buyId));
    if (!product) {
      return (
        <div className="container d-flex justify-content-center py-5">
          <h2 className="fw-bold text-danger">Product not found</h2>
        </div>
      );
    }
    checkoutItems = [{ ...product, qty: 1 }];
  } else {
    if (cart.length === 0) {
      navigate("/cart");
      return null;
    }
    checkoutItems = cart;
  }

  const totalAmount = checkoutItems.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  };

  const handleConfirm = (e) => {
    e.preventDefault();

    if (!form.address || !form.phone || !form.payment) {
      setError("Please fill all the required fields.");
      return;
    }

    const daysToAdd = Math.floor(Math.random() * 7) + 3;
    const deliveryDate = new Date();
    deliveryDate.setDate(deliveryDate.getDate() + daysToAdd);

    addOrder({
      id: "ORD" + Math.floor(Math.random() * 900000 + 100000),
      items: checkoutItems,
      total: totalAmount,
      date: deliveryDate.toDateString(),
      user: user.name
    });

    navigate("/order-success", {
      state: {
        items: checkoutItems,
        totalAmount,
        date: deliveryDate.toDateString()
      }
    });
  };

  return (
    <div className="container d-flex justify-content-center py-5">
      <div
        className="p-4 p-md-5 shadow-lg rounded-4 bg-white"
        style={{ maxWidth: "700px", width: "100%" }}
      >

        <h3 className="fw-bolder mb-4 text-center text-primary">
          <i className="bi bi-cart-check me-2"></i> Confirm Your Order
        </h3>

        {/* PRODUCT LIST */}
        <div className="mb-4">
          {checkoutItems.map((item) => (
            <div key={item.id} className="p-3 bg-light rounded-3 d-flex align-items-center mb-3">
              <img
                src={item.img}
                alt={item.title}
                className="rounded-3 me-3"
                style={{ width: "60px", height: "60px", objectFit: "cover" }}
              />
              <div>
                <p className="fw-semibold mb-1">{item.title}</p>
                <p className="fw-bold text-danger mb-0">
                  ₹ {item.price.toFixed(2)} x {item.qty}
                </p>
              </div>
            </div>
          ))}
        </div>

        {error && (
          <div className="alert alert-danger mb-3 py-2">{error}</div>
        )}

        <form onSubmit={handleConfirm}>

          {/* ADDRESS */}
          <div className="mb-3">
            <label className="form-label fw-semibold">Shipping Address</label>
            <textarea
              className="form-control form-control-lg"
              name="address"
              rows="3"
              value={form.address}
              onChange={handleChange}
              placeholder="Enter your full shipping address"
            />
          </div>

          {/* PHONE */}
          <div className="mb-3">
            <label className="form-label fw-semibold">Phone Number</label>
            <input
              type="tel"
              name="phone"
              className="form-control form-control-lg"
              value={form.phone}
              onChange={handleChange}
              placeholder="e.g., 98765 43210"
            />
          </div>

          {/* PAYMENT DROPDOWN (Option B) */}
          <div className="mb-4 payment-select-wrapper">

            <label className="form-label fw-semibold">Payment Method</label>

            <div
              className="payment-box"
              onClick={() => setShowPayment(!showPayment)}
            >
              {form.payment
                ? options.find((o) => o.value === form.payment)?.label
                : "--- Select Payment Method ---"}

              <span className="arrow">▼</span>
            </div>

            {showPayment && (
              <div className="payment-menu">
                {options.map((opt) => (
                  <div
                    key={opt.value}
                    className="payment-item"
                    onClick={() => {
                      setForm({ ...form, payment: opt.value });
                      setShowPayment(false);
                    }}
                  >
                    {opt.label}
                  </div>
                ))}
              </div>
            )}

            <div className="form-text mt-2 text-muted">
              Choose your preferred way to pay for this order.
            </div>
          </div>

          {/* SUBMIT BUTTON */}
          <button type="submit" className="btn btn-primary w-100 hero-btn">
            Place Order & Pay ₹ {totalAmount.toFixed(2)}
          </button>

        </form>

      </div>
    </div>
  );
};

export default CheckoutPage;
