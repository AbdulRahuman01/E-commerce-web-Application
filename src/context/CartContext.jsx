import React, { createContext, useEffect, useState, useContext } from "react";
import { AuthContext } from "./AuthContext";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const { user } = useContext(AuthContext); // watch user changes
  const [cart, setCart] = useState([]);

  // helper: storage key depends on user
  const storageKey = () => {
    return user && user.email ? `cart_${user.email}` : "cart_guest";
  };

  // load cart whenever user changes (or at mount)
  useEffect(() => {
    const data = localStorage.getItem(storageKey());
    if (data) {
      try {
        setCart(JSON.parse(data));
      } catch (e) {
        setCart([]);
      }
    } else {
      setCart([]);
    }
  }, [user]); // run on mount and on user change

  // persist cart on change
  useEffect(() => {
    localStorage.setItem(storageKey(), JSON.stringify(cart));
  }, [cart, user]); // also re-run when user changes to persist into new key

  const addToCart = (product) => {
    setCart((prev) => {
      const exists = prev.find((p) => p.id === product.id);
      if (exists) {
        return prev.map((p) =>
          p.id === product.id ? { ...p, qty: p.qty + 1 } : p
        );
      }
      // initial qty
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((p) => p.id !== id));
  };

  const updateQty = (id, qty) => {
    setCart((prev) => prev.map((p) => (p.id === id ? { ...p, qty } : p)));
  };

  const clearCart = () => setCart([]);

  return (
    <CartContext.Provider
      value={{ cart, addToCart, removeFromCart, updateQty, clearCart }}
    >
      {children}
    </CartContext.Provider>
  );
};
