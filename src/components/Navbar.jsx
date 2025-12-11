// src/components/Navbar.jsx
import React, { useContext, useState, useRef, useEffect } from "react";
import { createPortal } from "react-dom";
import { Link, useNavigate } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import { AuthContext } from "../context/AuthContext";
import LogoutModal from "../components/LogoutModal";
import "../styles/main.css";

import { SearchContext } from "../context/SearchContext";
import SearchSuggestions from "./SearchSuggestions";
import { products } from "../data/products";

const Navbar = () => {
  const { cart } = useContext(CartContext);
  const { user, logout } = useContext(AuthContext);

  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);

  const { searchTerm, setSearchTerm } = useContext(SearchContext);
  const navigate = useNavigate();
  const [showSuggestions, setShowSuggestions] = useState(false);

  const drawerRef = useRef(null);

  useEffect(() => {
    const handleOutside = (e) => {
      if (drawerOpen && drawerRef.current && !drawerRef.current.contains(e.target)) {
        setDrawerOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, [drawerOpen]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") {
        setDrawerOpen(false);
        setMobileSearchOpen(false);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  const openDrawer = () => {
    setDrawerOpen(true);
    // lock body scroll
    document.body.style.overflow = "hidden";
  };

  const closeDrawer = () => {
    setDrawerOpen(false);
    document.body.style.overflow = "";
  };

  // The mobile drawer/backdrop are rendered into document.body using a portal
  const MobileDrawerPortal = () => {
    if (!drawerOpen) return null;

    const drawerMarkup = (
      <>
        <div
          className="mobile-drawer-backdrop"
          onClick={closeDrawer}
          aria-hidden="true"
        />
        <aside className="mobile-drawer slide-in" ref={drawerRef} role="dialog" aria-modal="true" aria-label="Mobile menu">
          <div className="mobile-drawer-header d-flex align-items-center justify-content-between px-3 py-3">
            <div className="d-flex align-items-center gap-3">
              <div className="avatar bg-primary text-white rounded-circle d-flex align-items-center justify-content-center" style={{ width: 44, height: 44 }}>
                <i className="bi bi-person-fill"></i>
              </div>
              <div>
                {user ? (
                  <>
                    <div className="fw-bold">{user.name}</div>
                    <div className="small text-muted">{user.email}</div>
                  </>
                ) : (
                  <>
                    <div className="fw-bold">Welcome</div>
                    <div className="small text-muted">Sign in to access your account</div>
                  </>
                )}
              </div>
            </div>

            <button className="btn btn-sm btn-outline-secondary" onClick={closeDrawer} aria-label="Close menu">
              ✕
            </button>
          </div>

          <div className="mobile-drawer-body">
            <div className="list-group">
              {user ? (
                <button className="btn btn-danger w-100 mb-2" onClick={() => { setShowLogoutModal(true); closeDrawer(); }}>
                  Logout
                </button>
              ) : (
                <>
                  <Link to="/login" className="btn btn-primary w-100 mb-2" onClick={closeDrawer}>Login</Link>
                  <Link to="/signup" className="btn btn-outline-secondary w-100 mb-3" onClick={closeDrawer}>Signup</Link>
                </>
              )}

              <Link to="/cart" className="mobile-drawer-link" onClick={closeDrawer}>
                🛒 My Cart ({cart.length})
              </Link>
              <Link to="/profile" className="mobile-drawer-link" onClick={closeDrawer}>
                👤 My Account
              </Link>
            </div>

            <hr />

            <div className="px-3">
              <small className="text-muted">Help & Settings</small>
              <ul className="list-unstyled mt-2">
                <li><a className="mobile-help-link" href="#help">Help Center</a></li>
                <li><a className="mobile-help-link" href="#terms">Legal</a></li>
              </ul>
            </div>
          </div>

          <div className="mobile-drawer-footer px-3 py-3">
            <small className="text-muted">Made with ❤️ — StorePro</small>
          </div>
        </aside>
      </>
    );

    // render into document.body so fixed positioning isn't constrained by ancestor stacking contexts
    return createPortal(drawerMarkup, document.body);
  };

  return (
    <>
      {/* ====================== NAVBAR ====================== */}
      <nav className="navbar shadow-sm bg-white py-2">
        <div className="container d-flex align-items-center justify-content-between">

          {/* ================= MOBILE NAVBAR (Flipkart-style) ================= */}
          {/* ================= MOBILE NAVBAR + SEARCH ================= */}
<div className="d-flex d-md-none align-items-center justify-content-between w-100" style={{ minHeight: "48px" }}>

{/* If search is open → show inline search bar */}
{mobileSearchOpen ? (
  <>
    <button
      className="btn btn-light"
      onClick={() => {
        setMobileSearchOpen(false);
        setShowSuggestions(false);
      }}
      style={{ width: 42, height: 42 }}
    >
      ←
    </button>

    <input
      autoFocus
      type="text"
      className="form-control"
      placeholder="Search for products..."
      style={{ flexGrow: 1 }}
      value={searchTerm}
      onChange={(e) => {
        setSearchTerm(e.target.value);
        setShowSuggestions(e.target.value.trim().length > 0);
        navigate("/");
      }}
    />
  </>
) : (
  <>
    {/* LEFT HAMBURGER */}
    <button className="btn btn-light" onClick={openDrawer}>
      ☰
    </button>

    {/* CENTER BRAND */}
    <Link to="/" className="fw-bold text-primary fs-4 text-decoration-none">
      StorePro
    </Link>

    {/* RIGHT ICONS */}
    <div className="d-flex align-items-center" style={{ gap: "10px" }}>
      {/* Search button */}
      <button className="btn btn-light" onClick={() => setMobileSearchOpen(true)}>
        🔍
      </button>

      {/* Cart */}
      <Link to="/cart" className="btn btn-light position-relative">
        🛒
        <span
          style={{
            position: "absolute",
            top: "-4px",
            right: "-2px",
            background: "red",
            color: "white",
            padding: "1px 4px",
            borderRadius: "10px",
            fontSize: "10px"
          }}
        >
          {cart.length}
        </span>
      </Link>

      {/* Profile */}
      <Link to={user ? "/profile" : "/login"} className="btn btn-light">
        👤
      </Link>
    </div>
  </>
)}

</div>


          {/* ================= DESKTOP NAVBAR (UNCHANGED) ================= */}
          <div className="d-none d-md-flex w-100 align-items-center justify-content-between">

            <Link to="/" className="navbar-brand fw-bold fs-3 text-primary m-0">
              StorePro
            </Link>

            <div className="search-wrapper flex-grow-1 mx-3" style={{ position: "relative" }}>
              <input
                type="text"
                className="form-control search-input"
                placeholder="Search for products..."
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setShowSuggestions(e.target.value.trim().length > 0);
                  navigate("/");
                }}
                onFocus={() => {
                  if (searchTerm.trim() !== "") setShowSuggestions(true);
                }}
              />

              {showSuggestions && (
                <SearchSuggestions
                  results={products.filter((p) =>
                    p.title.toLowerCase().includes(searchTerm.toLowerCase())
                  )}
                  onClose={() => setShowSuggestions(false)}
                />
              )}
            </div>

            <div className="d-flex align-items-center gap-3">
              {user ? (
                <>
                  <span className="fw-semibold">Hi, {user.name}</span>
                  <button
                    className="btn btn-outline-danger btn-sm"
                    onClick={() => setShowLogoutModal(true)}
                  >
                    Logout
                  </button>
                  <Link to="/profile" className="nav-link fw-semibold">Profile</Link>
                </>
              ) : (
                <>
                  <Link to="/login" className="nav-link fw-semibold">Login</Link>
                  <Link to="/signup" className="nav-link fw-semibold">Signup</Link>
                </>
              )}

              <Link className="nav-link fw-semibold" to="/cart">
                Cart ({cart.length})
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* MOBILE SEARCH SUGGESTIONS */}
      {mobileSearchOpen && showSuggestions && (
        <SearchSuggestions
          results={products.filter((p) =>
            p.title.toLowerCase().includes(searchTerm.toLowerCase())
          )}
          onClose={() => setShowSuggestions(false)}
        />
      )}

      {/* DRAWER RENDERED VIA PORTAL */}
      <MobileDrawerPortal />

      {/* LOGOUT MODAL */}
      <LogoutModal
        show={showLogoutModal}
        close={() => setShowLogoutModal(false)}
        confirm={() => {
          logout();
          setShowLogoutModal(false);
        }}
      />
    </>
  );
};

export default Navbar;
