import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

const OrderSuccessPage = () => {
  const navigate = useNavigate();
  const { state } = useLocation();

  if (!state) {
    navigate("/");
    return null;
  }

  const { items, totalAmount, date } = state;  // FIXED 🔥

  return (
    <div className="container py-5 text-center">

      <div className="p-4 p-md-5 shadow-lg bg-white rounded-4" style={{ maxWidth: "650px", margin: "0 auto" }}>
        
        <h2 className="fw-bold text-success mb-3">
          🎉 Order Placed Successfully!
        </h2>

        <p className="text-muted mb-4">
          Thank you for shopping with us! Your items will arrive on:
        </p>

        <h4 className="fw-bold text-primary mb-4">{date}</h4>

        {/* ORDER ITEMS LIST */}
        <div className="text-start mb-4">
          {items.map(item => (
            <div 
              key={item.id}
              className="d-flex align-items-center p-2 bg-light rounded-3 mb-2"
            >
              <img 
                src={item.img} 
                alt={item.title}
                className="rounded-3 me-3"
                style={{ width: "50px", height: "50px", objectFit: "cover" }}
              />
              <div>
                <p className="fw-semibold mb-0">{item.title}</p>
                <span className="text-danger fw-bold">
                  ₹ {item.price.toFixed(2)} x {item.qty}
                </span>
              </div>
            </div>
          ))}
        </div>

        <h4 className="fw-bold text-dark mb-4">
          Total Paid: ₹ {totalAmount.toFixed(2)}
        </h4>

        <button className="btn btn-primary hero-btn w-100" onClick={() => navigate("/")}>
          Continue Shopping
        </button>

      </div>

    </div>
  );
};

export default OrderSuccessPage;
