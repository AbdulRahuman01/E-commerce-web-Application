import React, { useState } from "react";

const PaymentDropdown = ({ value, onChange }) => {
  const [open, setOpen] = useState(false);

  const options = [
    { value: "", label: "Select Payment Method" },
    { value: "COD", label: "Cash on Delivery" },
    { value: "UPI", label: "UPI / Digital Wallets" },
    { value: "CARD", label: "Credit/Debit Card" },
  ];

  return (
    <div className="payment-dd-wrapper">
      {/* Selected Box */}
      <div
        className="payment-dd-selected"
        onClick={() => setOpen(!open)}
      >
        {options.find(o => o.value === value)?.label || "Select Payment Method"}
        <span className="arrow">▼</span>
      </div>

      {/* Dropdown List */}
      {open && (
        <div className="payment-dd-menu">
          {options.map(opt => (
            <div
              key={opt.value}
              className="payment-dd-item"
              onClick={() => {
                onChange(opt.value);
                setOpen(false);
              }}
            >
              {opt.label}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default PaymentDropdown;
