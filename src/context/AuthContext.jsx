import React, { createContext, useEffect, useState } from "react";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // load current logged user
  useEffect(() => {
    const raw = localStorage.getItem("user");
    if (raw) {
      try {
        setUser(JSON.parse(raw));
      } catch (e) {
        localStorage.removeItem("user");
      }
    }
    setLoading(false);
  }, []);

  // signup: store user in local users list
  const signup = ({ name, email, password }) => {
    if (!email || !password || !name) return { ok: false, msg: "Missing fields" };

    const existing = JSON.parse(localStorage.getItem("users") || "[]");
    const exists = existing.find((u) => u.email === email.toLowerCase());
    if (exists) return { ok: false, msg: "User already exists" };

    const newUser = { name, email: email.toLowerCase(), password };
    existing.push(newUser);
    localStorage.setItem("users", JSON.stringify(existing));
    return { ok: true, user: { name, email: email.toLowerCase() } };
  };

  // login: check users list
  const login = ({ email, password }) => {
    const existing = JSON.parse(localStorage.getItem("users") || "[]");
    const found = existing.find(
      (u) => u.email === email.toLowerCase() && u.password === password
    );
    if (!found) return { ok: false, msg: "Invalid email or password" };

    const userObj = { name: found.name, email: found.email };
    setUser(userObj);
    localStorage.setItem("user", JSON.stringify(userObj));
    return { ok: true, user: userObj };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
    // We DON'T clear per-user carts from storage; CartContext will handle current in-memory cart reset.
  };
  const googleLogin = (googleUser) => {
    setUser(googleUser);
    localStorage.setItem("user", JSON.stringify(googleUser));
  };
  

  return (
    <AuthContext.Provider value={{ user, loading,googleLogin, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
