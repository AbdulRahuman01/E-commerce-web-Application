import React from "react";
import "../styles/main.css";

const LogoutModal = ({ show, close, confirm }) => {
  if (!show) return null;

  return (
    // Use the overlay defined in main.css
    <div className="modal-overlay" onClick={close}>
      
      {/* Use the modal-box and small-modal for styling consistency */}
      <div 
        className="modal-box small-modal text-center p-4" 
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button className="modal-close" onClick={close}>
          &times;
        </button>

        {/* Icon for visual impact */}
        <div className="mb-3">
            <i className="bi bi-box-arrow-right display-3 text-warning"></i>
        </div>

        {/* Header */}
        <h4 className="fw-bolder mb-2">Confirm Logout</h4>
        
        {/* Message */}
        <p className="text-muted mb-4">
            Are you sure you want to log out of your account?
        </p>

        {/* Action Buttons */}
        <div className="d-flex gap-3 mt-4">
          <button 
            className="btn btn-outline-secondary w-50 fw-semibold" 
            onClick={close}
          >
            Cancel
          </button>
          <button 
            className="btn btn-danger w-50 fw-bold" 
            onClick={confirm}
          >
            <i className="bi bi-lock-fill me-1"></i> Log Out
          </button>
        </div>
      </div>
    </div>
  );
};

export default LogoutModal;