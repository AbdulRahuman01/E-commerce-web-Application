import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import "../styles/main.css";

const CartPage = () => {
  const { cart, removeFromCart, updateQty } = useContext(CartContext);
  const navigate = useNavigate();

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const formattedTotal = `₹ ${total.toFixed(2)}`;

  const handleCheckout = () => {
    if (cart.length === 0) return;
    navigate("/checkout");  // ✅ CHECKOUT FIXED
  };

  return (
    <div className="container py-5">
      <h2 className="fw-bold mb-4">Your Shopping Cart</h2>

      {cart.length === 0 ? (
        <div className="text-center py-5">
          <i className="bi bi-cart-x display-4 text-muted mb-3"></i>
          <h4 className="text-muted">Your cart is empty. Go find some deals!</h4>
          <button
            className="btn btn-primary mt-3 hero-btn"
            onClick={() => navigate("/")}
          >
            Start Shopping
          </button>
        </div>
      ) : (
        <div className="row g-4">
          <div className="col-lg-8">
            {cart.map((item) => (
              <div key={item.id} className="cart-card p-3 mb-3 border rounded-4 bg-white shadow-sm">
                <div className="row align-items-center">
                  <div className="col-3 col-sm-2">
                    <img
                      src={item.img}
                      alt={item.title}
                      className="img-fluid rounded-3"
                      style={{ maxHeight: "100px", objectFit: "cover" }}
                    />
                  </div>

                  <div className="col-9 col-sm-10 d-sm-flex justify-content-between align-items-center">
                    <div>
                      <h5 className="fw-bold mb-1">{item.title}</h5>
                      <p className="text-primary fw-bold fs-5 mb-sm-0 mb-2">{`₹ ${item.price.toFixed(2)}`}</p>
                    </div>

                    <div className="d-flex align-items-center gap-2 me-4">
                      <button
                        className="btn btn-outline-secondary btn-sm"
                        onClick={() => updateQty(item.id, Math.max(1, item.qty - 1))}
                        disabled={item.qty === 1}
                      >
                        -
                      </button>

                      <span className="fw-bold px-2">{item.qty}</span>

                      <button
                        className="btn btn-outline-secondary btn-sm"
                        onClick={() => updateQty(item.id, item.qty + 1)}
                      >
                        +
                      </button>
                    </div>

                    <button
                      className="btn btn-outline-danger btn-sm mt-2 mt-sm-0"
                      onClick={() => removeFromCart(item.id)}
                    >
                      <i className="bi bi-trash-fill"></i> Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="col-lg-4">
            <div className="p-4 rounded-4 shadow-lg bg-white sticky-top" style={{ top: "20px" }}>
              <h4 className="fw-bolder mb-3 border-bottom pb-2">Order Summary</h4>

              <p className="d-flex justify-content-between text-muted fs-6">
                <span>Total Items ({cart.length})</span>
                <span>{formattedTotal}</span>
              </p>

              <p className="d-flex justify-content-between text-muted fs-6">
                <span>Shipping Fee</span>
                <span className="text-success">FREE</span>
              </p>

              <hr className="my-3" />

              <p className="d-flex justify-content-between fw-bolder fs-5 text-dark">
                <span>Total Amount</span>
                <span>{formattedTotal}</span>
              </p>

              <button className="btn btn-primary w-100 mt-3 hero-btn btn-lg" onClick={handleCheckout}>
                Proceed to Checkout
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CartPage;
