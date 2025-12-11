import React from "react";
import { useNavigate } from "react-router-dom";
// Assuming you have imported Bootstrap Icons or are using standard emojis

const categories = [
  { name: "Mobiles", icon: "📱" },
  { name: "Electronics", icon: "💻" },
  { name: "Fashion", icon: "👗" },
  { name: "Home", icon: "🏠" },
  { name: "Toys", icon: "🧸" },
  { name: "Sports", icon: "⚽" },
  { name: "Grocery", icon: "🛒" },
];

const CategoryRow = () => {
  const navigate = useNavigate();

  return (
    <div className="container my-4 category-row-container">
  <h3 className="text-center fw-bold mb-4">Explore Categories</h3>

  <div className="category-wrapper">
    {categories.map((cat, index) => (
      <div
        key={index}
        className="category-item text-center"
        onClick={() => navigate(`/category/${cat.name}`)}
        style={{ cursor: "pointer" }}
      >
        <div className="category-icon-bg">
          <span className="category-icon">{cat.icon}</span>
        </div>
        <p className="category-text">{cat.name}</p>
      </div>
    ))}
  </div>
</div>

  );
};

export default CategoryRow;