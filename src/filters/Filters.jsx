// Filters.js
import React from "react";

const Filters = ({
  categories,
  categoryFilter,
  setCategoryFilter,
  priceFilter,
  setPriceFilter,
  ratingFilter,
  setRatingFilter,
  sortOption,
  setSortOption,
  setCurrentPage,
}) => {
  return (
    <aside className="sidebar">
      <h3>Filters</h3>

      {/* Category Filter */}
      <div className="filter-section">
        <label>Category</label>
        <select
          value={categoryFilter}
          onChange={(e) => {
            setCategoryFilter(e.target.value);
            setCurrentPage(1);
          }}
        >
          <option value="All">All</option>
          {categories.map((cat) => {
            const value = typeof cat === "string" ? cat : cat.name;
            return (
              <option key={value} value={value}>
                {value.charAt(0).toUpperCase() + value.slice(1)}
              </option>
            );
          })}
        </select>
      </div>

      {/* Price Filter */}
      <div className="filter-section">
        <label>Price</label>
        <select
          value={priceFilter}
          onChange={(e) => {
            setPriceFilter(e.target.value);
            setCurrentPage(1);
          }}
        >
          <option>All</option>
          <option>₹0 - ₹1000</option>
          <option>₹1000 - ₹3000</option>
          <option>₹3000+</option>
        </select>
      </div>

      {/* Rating Filter */}
      <div className="filter-section">
        <label>Rating</label>
        <select
          value={ratingFilter}
          onChange={(e) => {
            setRatingFilter(e.target.value);
            setCurrentPage(1);
          }}
        >
          <option>All</option>
          <option>4★ & above</option>
          <option>3★ & above</option>
          <option>2★ & above</option>
        </select>
      </div>

      {/* Sort Option */}
      <div className="filter-section">
        <label>Sort By</label>
        <select
          value={sortOption}
          onChange={(e) => {
            setSortOption(e.target.value);
            setCurrentPage(1);
          }}
        >
          <option value="default">Default</option>
          <option value="price-low">Price Low to High</option>
          <option value="price-high">Price High to Low</option>
          <option value="rating">Rating</option>
        </select>
      </div>
    </aside>
  );
};

export default Filters;
