import React, { useState, useContext } from "react";
import "../styles/main.css";

import { products } from "../data/products";
import ProductCard from "../components/ProductCard";
import CategoryRow from "../components/CategoryRow";
import { SearchContext } from "../context/SearchContext";

import HomeSlider from "../components/HomeSlider";

const Home = () => {

  const [selectedCategory, setSelectedCategory] = useState("");
  const { searchTerm } = useContext(SearchContext);

  // Filter function applied globally
  const filterBySearch = (list) => {
    if (!searchTerm.trim()) return list;
    return list.filter((p) =>
      p.title.toLowerCase().includes(searchTerm.toLowerCase())
    );
  };

  return (
    <>

      {/* ---------------- HOME SLIDER ---------------- */}
      <HomeSlider />
      {/* ---------------- CATEGORY ROW ---------------- */}
      <CategoryRow onSelect={(cat) => setSelectedCategory(cat)} />

      {/* ---------------- CATEGORY SELECTED SECTION ---------------- */}
      {selectedCategory && (
        <section className="container my-4">
          <h4 className="fw-bold mb-3">{selectedCategory} - Top Picks</h4>

          <div className="row">
            {filterBySearch(
              products.filter((p) => p.category === selectedCategory)
            )
              .slice(0, 6)
              .map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
          </div>
        </section>
      )}

      {/* ---------------- HERO SECTION ---------------- */}
      <section id="home" className="hero-section d-flex align-items-center">
        <div className="container">
          <div className="row align-items-center" data-aos="fade-up">

            {/* LEFT TEXT */}
            <div className="col-md-6">
              <h1 className="display-4 fw-bold mb-3">
                Discover Products You’ll <span className="text-primary">Love</span>
              </h1>

              <p className="lead mb-4 text-muted">
                Explore premium quality items at the best prices.
                Shop smart. Shop fast. Shop with confidence.
              </p>

              <a href="#products" className="btn btn-primary btn-lg px-4 hero-btn">
                Shop Now
              </a>
            </div>

            {/* RIGHT IMAGE */}
            <div className="col-md-6 text-center" data-aos="zoom-in">
              <img
                src="https://cdn.searchenginejournal.com/wp-content/uploads/2022/08/google-shopping-ads-6304dccb7a49e-sej.png"
                alt="Shopping"
                className="img-fluid hero-img"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- TODAY'S DEALS SECTION ---------------- */}
      <section className="container my-5">
        <h3 className="fw-bold mb-4">🔥 Today's Deals</h3>

        <div className="row">
          {filterBySearch(
            products.filter((p) => p.category === "Electronics")
          )
            .slice(0, 6)
            .map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
        </div>
      </section>
    </>
  );
};

export default Home;
