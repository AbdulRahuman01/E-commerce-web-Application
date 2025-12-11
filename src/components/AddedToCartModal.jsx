import React from "react";
import { Link } from "react-router-dom";

// The item data should be passed via props when the modal is opened
const AddedToCartModal = ({ show, close, product }) => {
  // If the modal isn't visible, return null to render nothing
  if (!show) {
    return null;
  }

  // Fallback data if product details are missing
  const item = product || { title: "Item Added", price: 0.00, img: "path/to/default/image.jpg" };

  return (
    // Reusing the general modal-overlay and small-modal styles
    <div className="modal-overlay">
      <div className="modal-box small-modal">
        
        {/* Close Button */}
        <button className="modal-close" onClick={close}>
          &times;
        </button>

        {/* Header */}
        <div className="text-center mb-4">
          <h4 className="fw-bold text-success mb-2">
            <i className="bi bi-check-circle-fill me-2"></i> Added to Cart!
          </h4>
        </div>

        {/* Product Summary Section */}
        <div className="d-flex align-items-center mb-4 p-3 border rounded-3 bg-light">
            <img 
                src={item.img} 
                alt={item.title} 
                className="rounded-3 me-3" 
                style={{ width: '60px', height: '60px', objectFit: 'cover' }}
            />
            <div>
                <p className="fw-semibold mb-1 text-truncate" style={{ maxWidth: '200px' }}>
                    {item.title}
                </p>
                <p className="fw-bold text-primary mb-0">${item.price.toFixed(2)}</p>
            </div>
        </div>

        {/* Action Buttons (CTAs) */}
        <div className="d-grid gap-2">
            
            {/* Primary CTA: View Cart/Checkout */}
            <Link to="/cart" className="btn btn-primary fw-bold hero-btn" onClick={close}>
                View Cart & Checkout
            </Link>

            {/* Secondary CTA: Continue Shopping */}
            <button className="btn btn-outline-secondary fw-bold" onClick={close}>
                Continue Shopping
            </button>
        </div>
      </div>
    </div>
  );
};

export default AddedToCartModal;