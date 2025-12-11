import React from "react";

const Filters = ({ search, setSearch, category, setCategory, sort, setSort, categories }) => {
  return (
    <div className="container my-5 p-4 bg-light" data-aos="fade-up">

      <div className="row g-3">

        {/* SEARCH BAR */}
        <div className="col-md-4">
          <input
            type="text"
            className="form-control form-control-lg"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* CATEGORY DROPDOWN */}
        <div className="col-md-4">
          <select
            className="form-select form-select-lg"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="">All Categories</option>
            {categories.map((cat, index) => (
              <option key={index} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        {/* SORT DROPDOWN */}
        <div className="col-md-4">
          <select
            className="form-select form-select-lg"
            value={sort}
            onChange={(e) => setSort(e.target.value)}
          >
            <option value="">Sort by Price</option>
            <option value="low-high">Low → High</option>
            <option value="high-low">High → Low</option>
          </select>
        </div>

      </div>
    </div>
  );
};

export default Filters;
