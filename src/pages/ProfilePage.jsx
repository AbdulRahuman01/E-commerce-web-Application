import React, { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { OrderContext } from "../context/OrderContext";

const ProfilePage = () => {
  const { user, loading } = useContext(AuthContext);
  const { orders } = useContext(OrderContext);

  // 1️⃣ Prevent blank page on refresh
  if (loading) return null;

  // 2️⃣ Redirect or show message when not logged in
  if (!user) {
    return (
      <div className="container py-5">
        <h3 className="text-danger fw-bold">Please log in to view your profile.</h3>
      </div>
    );
  }

  const userOrders = orders.filter(o => o.user === user?.name);

  return (
    <div className="container py-5">

      {/* USER INFO */}
      <div className="p-4 bg-white shadow-sm rounded-4 mb-4">
        <h3 className="fw-bold mb-2">Hi, {user?.name}</h3>
        <p className="text-muted mb-1">Email: {user?.email}</p>
        <p className="text-muted">Total Orders: {userOrders.length}</p>
      </div>

      {/* PURCHASE HISTORY */}
      <h4 className="fw-bold mb-3">Your Orders</h4>

      {userOrders.length === 0 ? (
        <p className="text-muted">You haven't purchased anything yet.</p>
      ) : (
        userOrders.map((order) => (
          <div
            key={order.id}
            className="p-3 bg-white shadow-sm rounded-4 mb-3"
          >
            <div className="d-flex justify-content-between">
              <div>
                <h5 className="fw-bold">Order #{order.id}</h5>
                <p className="text-muted">Date: {order.date}</p>
                <p className="fw-semibold">Total: ₹ {order.total.toFixed(2)}</p>
              </div>
            </div>

            {/* ITEMS */}
            {order.items.map((item) => (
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
                  <p className="mb-0 fw-semibold">{item.title}</p>
                  <small className="text-muted">
                    ₹ {item.price.toFixed(2)} × {item.qty}
                  </small>
                </div>
              </div>
            ))}
          </div>
        ))
      )}

    </div>
  );
};

export default ProfilePage;
