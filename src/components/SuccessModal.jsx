import React from "react";
// Assuming you are still using Bootstrap classes alongside your custom styles
import "../styles/main.css"; 

const SuccessModal = ({ show, message, close }) => {
  if (!show) return null;

  return (
    // The overlay handles background dimming and closing when clicked outside
    <div className="modal-overlay" onClick={close}>
      {/* Added 'success-modal-content' for specific styling, removed e.stopPropagation for simplicity 
          but you can re-add if needed */}
      <div className="modal-box success-modal-content">
        
        {/* Visual Header */}
        <div className="text-center mb-4">
          {/* Custom large success circle icon */}
          <div className="success-icon-circle">
            <span className="success-icon">✓</span> 
          </div>
          <h4 className="fw-bold mt-3">Success!</h4>
        </div>
        
        {/* Message Body */}
        <p className="text-center text-secondary mb-4">{message}</p>

        {/* Action Button */}
        <button className="btn btn-success w-100" onClick={close}>
          Close
        </button>
      </div>
    </div>
  );
};

export default SuccessModal;