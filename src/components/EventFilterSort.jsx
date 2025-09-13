import React from "react";
import "../assets/css/eventFilterSort.css";

const categories = [
  "All Events",
  "Academic",
  "Cultural",
  "Sports",
  "Departmental",
];

const EventFilterSort = ({
  selectedCategory,
  onCategoryChange,
  sortOrder,
  onSortOrderChange,
}) => {
  return (
    <div className="event-filter-sort-container">
      <div className="event-filter-section">
        <h2>Filter by Category</h2>
        <div className="category-buttons">
          {categories.map((cat) => (
            <button
              key={cat}
              className={
                selectedCategory === cat
                  ? "category-btn active"
                  : "category-btn"
              }
              onClick={() => onCategoryChange(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>
      <div className="event-sort-section">
        <h2>Sort Events</h2>
        <select
          className="sort-dropdown"
          value={sortOrder}
          onChange={(e) => onSortOrderChange(e.target.value)}
        >
          <option value="newest">⬆ Date (Newest First)</option>
          <option value="oldest">⬇ Date (Oldest First)</option>
        </select>
      </div>
    </div>
  );
};

export default EventFilterSort;
