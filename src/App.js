import React from "react";
import { Routes, Route, useLocation } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import CartPage from "./pages/CartPage";
import ProductDetail from "./pages/ProductDetail";
import CategoryPage from "./pages/CategoryPage";

import { AuthProvider } from "./context/AuthContext";
import { CartProvider } from "./context/CartContext";

import CheckoutPage from "./pages/CheckoutPage";
import OrderSuccessPage from "./pages/OrderSuccessPage";

import ScrollToTop from "./components/ScrollToTop";
import { SearchProvider } from "./context/SearchContext";

import { OrderProvider } from "./context/OrderContext";
import ProfilePage from "./pages/ProfilePage";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";


function App() {
  const location = useLocation();

  const hideFooter =
    location.pathname === "/login" ||
    location.pathname === "/signup";

  return (
    <AuthProvider>
      <CartProvider>
        <OrderProvider>
        <SearchProvider>
          <>
            <ScrollToTop />
            <Navbar />

            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/signup" element={<SignupPage />} />
              <Route path="/cart" element={<CartPage />} />
              <Route path="/profile" element={<ProfilePage />} />
              <Route path="/product/:id" element={<ProductDetail />} />
              
              {/* FIXED */}
              <Route path="/checkout" element={<CheckoutPage />} />

              <Route path="/order-success" element={<OrderSuccessPage />} />
              <Route path="/category/:name" element={<CategoryPage />} />
            </Routes>

            {!hideFooter && <Footer />}
          </>
        </SearchProvider>
        </OrderProvider>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
