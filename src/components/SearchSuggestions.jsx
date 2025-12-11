import React from "react";
import { Link } from "react-router-dom";
import "../styles/main.css";

const SearchSuggestions = ({ results, onClose }) => {
  if (!results.length) return null;

  return (
    <div className="search-dropdown shadow-lg">
      {results.map((item) => (
        <Link
          to={`/product/${item.id}`}
          className="search-suggestion-item"
          key={item.id}
          onClick={onClose}
        >
          <img src={item.img} alt={item.title} className="suggestion-img" />

          <div>
            <p className="suggestion-title">{item.title}</p>
            <p className="suggestion-category">in {item.category}</p>
          </div>
        </Link>
      ))}
    </div>
  );
};

export default SearchSuggestions;
