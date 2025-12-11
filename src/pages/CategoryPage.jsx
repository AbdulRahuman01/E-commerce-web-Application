import React, { useState } from "react";
import { useParams } from "react-router-dom";
import { products } from "../data/products";
import ProductCard from "../components/ProductCard";

const ITEMS_PER_PAGE = 8;

const CategoryPage = () => {
  const { name } = useParams();
  const [page, setPage] = useState(1);

  // Filter category products
  const categoryProducts = products.filter(
    (p) => p.category.toLowerCase() === name.toLowerCase()
  );

  // Calculate pagination
  const totalPages = Math.ceil(categoryProducts.length / ITEMS_PER_PAGE);

  const startIndex = (page - 1) * ITEMS_PER_PAGE;
  const paginatedProducts = categoryProducts.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE
  );

  // Change page
  const goToPage = (num) => {
    if (num >= 1 && num <= totalPages) {
      setPage(num);
      window.scrollTo({ top: 0, behavior: "smooth" }); // scroll to top on page change
    }
  };

  return (
    <div className="container my-5">
      <h2 className="fw-bold mb-4">{name}</h2>

      <div className="row">
        {paginatedProducts.length > 0 ? (
          paginatedProducts.map((p) => <ProductCard key={p.id} product={p} />)
        ) : (
          <h4 className="text-muted">No products found</h4>
        )}
      </div>

      {/* PAGINATION UI */}
      {totalPages > 1 && (
  <div className="pagination-wrapper d-flex justify-content-center mt-4 flex-wrap">

    <button
      className="page-btn"
      onClick={() => goToPage(page - 1)}
      disabled={page === 1}
    >
      ◀
    </button>

    {[...Array(totalPages)].map((_, index) => {
      const num = index + 1;
      return (
        <button
          key={num}
          className={`page-btn ${num === page ? "active" : ""}`}
          onClick={() => goToPage(num)}
        >
          {num}
        </button>
      );
    })}

    <button
      className="page-btn"
      onClick={() => goToPage(page + 1)}
      disabled={page === totalPages}
    >
      ▶
    </button>

  </div>
)}
    </div>
  );
};

export default CategoryPage;
