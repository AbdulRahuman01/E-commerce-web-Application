import React from "react";

const LoginRequiredModal = ({ show, close, goToLogin }) => {
  if (!show) return null;

  return (
    <div className="modal-overlay" onClick={close}>
      <div 
        className="modal-box text-center p-4"
        onClick={(e) => e.stopPropagation()}
        style={{
          borderRadius: "16px",
          maxWidth: "380px",
          width: "90%",
        }}
      >
        {/* ICON */}
        <div 
          style={{
            fontSize: "45px",
            color: "#3B82F6",
            marginBottom: "10px"
          }}
        >
          🔒
        </div>

        {/* TITLE */}
        <h4 className="fw-bold mb-2" style={{ fontSize: "1.3rem" }}>
          Login Required
        </h4>

        {/* MESSAGE */}
        <p className="text-muted mb-4" style={{ fontSize: "0.95rem" }}>
          You need to login to access this feature.
        </p>

        {/* BUTTON */}
        <button
          className="btn btn-primary w-100 fw-bold py-2"
          onClick={goToLogin}
          style={{ borderRadius: "10px" }}
        >
          Login Now
        </button>

        {/* CLOSE TEXT */}
        <button 
          className="btn btn-link mt-3 text-muted"
          onClick={close}
          style={{ fontSize: "0.9rem" }}
        >
          Cancel
        </button>
      </div>
    </div>
  );
};

export default LoginRequiredModal;
