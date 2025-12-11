import React from "react";
import "../styles/main.css";

const Footer = () => {
  return (
    <footer className="footer mt-5 pt-5 pb-3">
      <div className="container">

        <div className="row">

          {/* LEFT SECTION */}
          <div className="col-md-4 mb-4">
            <h4 className="fw-bold">StorePro</h4>
            <p className="text-muted small">
              The best place to shop electronics, fashion, home essentials and more.
              Trusted. Fast. Simple.
            </p>
          </div>

          {/* MIDDLE LINKS */}
          <div className="col-md-4 mb-4">
            <h6 className="fw-bold mb-2">Quick Links</h6>
            <ul className="footer-links">
              <li><a href="/">Home</a></li>
              <li><a href="/cart">Cart</a></li>
              <li><a href="/category/Electronics">Electronics</a></li>
              <li><a href="/category/Fashion">Fashion</a></li>
            </ul>
          </div>

          {/* RIGHT SECTION */}
          <div className="col-md-4 mb-4">
            <h6 className="fw-bold mb-2">Contact</h6>
            <p className="text-muted small mb-1">📧 support@storepro.com</p>
            <p className="text-muted small mb-1">📞 +91 98765 43210</p>
          </div>

        </div>

        <hr />

        <p className="text-center text-muted small mb-0">
          © {new Date().getFullYear()} StorePro — All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
