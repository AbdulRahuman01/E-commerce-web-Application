import React from "react";
import "../styles/main.css";
import { useNavigate } from "react-router-dom";

const ProductCard = ({ product}) => {
    const navigate = useNavigate();
  return (
    <div 
      className="col-12 col-md-6 col-lg-3 mb-4"
      onClick={() => navigate(`/product/${product.id}`)}
    >
      <div className="product-card shadow-sm">
        
        {/* IMAGE LEFT (MOBILE) */}
        <div className="product-img-wrapper">
          <img 
            src={product.img} 
            alt={product.title} 
            className="product-img"
          />
        </div>

        {/* TEXT RIGHT */}
        <div className="product-info">
          <h6 className="fw-bold mb-1">{product.title}</h6>
          <p className="text-primary fw-semibold mb-1">₹ {product.price}</p>
          <p className="text-muted small">⭐ {product.rating}</p>
        </div>

      </div>
    </div>
  );
};

export default ProductCard;
