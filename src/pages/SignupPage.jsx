/* global google */
import React, { useState, useContext, useEffect } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";
import SuccessModal from "../components/SuccessModal";
import { jwtDecode } from "jwt-decode";

const SignupPage = () => {
  const { signup, user, loading, login } = useContext(AuthContext);
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [showModal, setShowModal] = useState(false);
  const [error, setError] = useState("");

  // 🚫 DO NOT RETURN BEFORE HOOKS — So we check without returning early
  const isLoggedIn = !loading && user;

  // 🔥 Redirect logged-in user (AFTER hooks)
  useEffect(() => {
    if (!loading && user) {
      navigate("/");
    }
  }, [loading, user, navigate]);

  // GOOGLE LOGIN SETUP (Runs once)
  useEffect(() => {
    if (!window.google) return;

    google.accounts.id.initialize({
      client_id:
        "569068305638-g1n47q2at2k8lr29igafdktdvpkg6j86.apps.googleusercontent.com",
      callback: handleGoogleResponse,
    });

    google.accounts.id.renderButton(
      document.getElementById("googleLoginBtn"),
      { theme: "outline", size: "large", width: "100%" }
    );
  }, []);

  // 🔥 Google Login Handler
  const handleGoogleResponse = (response) => {
    const userObj = jwtDecode(response.credential);

    const googleUser = {
      name: userObj.name,
      email: userObj.email,
      picture: userObj.picture,
      provider: "google",
    };

    // If user already exists → login
    login({ email: googleUser.email, password: "" });

    // Save user and redirect
    localStorage.setItem("user", JSON.stringify(googleUser));
    navigate("/");
  };

  // FORM HANDLERS
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSignup = (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.password) {
      setError("Please fill out all fields.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (form.password.length < 6) {
      setError("Password must be at least 6 characters long.");
      return;
    }

    const res = signup(form);

    if (!res.ok) {
      setError(res.msg || "Something went wrong.");
      return;
    }

    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    navigate("/login");
  };

  // ❌ NO RETURN HERE — MUST NOT BREAK HOOK ORDER

  return (
    <div className="container d-flex justify-content-center py-5">
      <div
        className="p-4 p-md-5 shadow-lg rounded-4 bg-white"
        style={{ maxWidth: "450px", width: "100%" }}
      >
        <h3 className="fw-bolder mb-4 text-center text-primary">
          <i className="bi bi-person-circle me-2"></i> Create Account
        </h3>

        <p className="text-center text-muted mb-4">
          Start your journey with us today!
        </p>

        <form onSubmit={handleSignup}>
          {error && (
            <div className="alert alert-danger mb-3 py-2" role="alert">
              {error}
            </div>
          )}

          <div className="mb-3">
            <input
              type="text"
              name="name"
              className="form-control form-control-lg"
              placeholder="Full Name"
              value={form.name}
              onChange={handleChange}
            />
          </div>

          <div className="mb-3">
            <input
              type="email"
              name="email"
              className="form-control form-control-lg"
              placeholder="Email Address"
              value={form.email}
              onChange={handleChange}
            />
          </div>

          <div className="mb-4">
            <input
              type="password"
              name="password"
              className="form-control form-control-lg"
              placeholder="Password (min 6 chars)"
              value={form.password}
              onChange={handleChange}
            />
          </div>

          <button type="submit" className="btn btn-primary w-100 hero-btn">
            Sign Up Now
          </button>
        </form>

        {/* GOOGLE LOGIN BUTTON */}
        <div className="mt-4">
          <div id="googleLoginBtn"></div>
        </div>

        <p className="text-center mt-4 mb-0 text-muted">
          Already have an account?{" "}
          <Link to="/login" className="text-primary fw-semibold">
            Login
          </Link>
        </p>
      </div>

      <SuccessModal
        show={showModal}
        message="Your account has been created successfully! Please log in."
        close={closeModal}
      />
    </div>
  );
};

export default SignupPage;
