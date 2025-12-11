import React, { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";



const LoginPage = () => {
  const { login, user, loading, googleLogin } = useContext(AuthContext);
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    const res = login({
      email: form.email.trim(),
      password: form.password,
    });

    if (!res.ok) {
      setError(res.msg || "Invalid email or password. Please try again.");
      return;
    }

    navigate("/");
  };

  // 🚀 MUST COME BEFORE ANY EARLY RETURN
  
  // 🚀 THIS ALSO MUST COME BEFORE RETURN
  useEffect(() => {
    if (!loading && user) {
      navigate("/");
    }
  }, [loading, user, navigate]);

  // Now safe to return
  if (loading) return null;
  if (user) return null;

  return (
    <div
      className="container d-flex align-items-center justify-content-center"
      style={{ minHeight: "90vh" }}
    >
      <div
        className="card p-5 border-0 shadow-lg"
        style={{
          maxWidth: 400,
          width: "100%",
          borderRadius: "1rem",
        }}
      >
        <h2 className="text-center mb-4 fw-bold text-primary">
          Login to Your Account
        </h2>

        {error && <div className="alert alert-danger text-center">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <input
              name="email"
              value={form.email}
              onChange={handleChange}
              className="form-control form-control-lg"
              placeholder="Email Address"
              type="email"
              required
            />
          </div>

          <div className="mb-4">
            <input
              name="password"
              value={form.password}
              onChange={handleChange}
              className="form-control form-control-lg"
              placeholder="Password"
              type="password"
              required
            />
          </div>

          <button
            className="btn btn-primary btn-lg w-100 mt-3"
            type="submit"
            style={{ letterSpacing: "1px" }}
          >
            LOGIN
          </button>
        </form>
        

       

        <div className="text-center mt-4">
          <small className="text-muted">
            Need an account?{" "}
            <a href="/signup" className="text-decoration-none">
              Sign Up
            </a>
          </small>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
