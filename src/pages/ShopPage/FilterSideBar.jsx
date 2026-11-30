
import { useState } from "react";
import "./FilterSideBar.css";

function FilterSideBar({ onApplyFilters, onClearFilters }) {
  const [category, setCategory] = useState([]);
  const [price, setPrice] = useState("");
  const [sizes, setSizes] = useState([]);

  // Handle category selection
  const handleCategoryChange = (value) => {
    setCategory((prev) =>
      prev.includes(value)
        ? prev.filter((item) => item !== value)
        : [...prev, value]
    );
  };

  // Handle size selection
  const handleSizeChange = (value) => {
    setSizes((prev) =>
      prev.includes(value)
        ? prev.filter((item) => item !== value)
        : [...prev, value]
    );
  };

  // Apply filters
  const handleApply = () => {
    onApplyFilters?.({
      category,
      price,
      sizes,
    });
  };

  // Clear filters
  const handleClear = () => {
    setCategory([]);
    setPrice("");
    setSizes([]);
    onClearFilters?.();
  };

  return (
    <aside className="filter-sidebar">
      <h2>Filter By</h2>

      <div className="filter-group">
        <h3>Category</h3>

        {["Men", "Women", "Accessories"].map((item) => (
          <label key={item}>
            <input
              type="checkbox"
              checked={category.includes(item)}
              onChange={() => handleCategoryChange(item)}
            />
            {item}
          </label>
        ))}
      </div>

      <div className="filter-group">
        <h3>Price Range</h3>

        {[
          { label: "Under Rs. 1,000", value: "under1000" },
          { label: "Rs. 1,000 - Rs. 2,000", value: "1000to2000" },
          { label: "Above Rs. 3,000", value: "above3000" },
        ].map((item) => (
          <label key={item.value}>
            <input
              type="radio"
              name="price"
              value={item.value}
              checked={price === item.value}
              onChange={(e) => setPrice(e.target.value)}
            />
            {item.label}
          </label>
        ))}
      </div>

      <div className="filter-group">
        <h3>Size</h3>

        {["S", "M", "L", "XL"].map((size) => (
          <label key={size}>
            <input
              type="checkbox"
              checked={sizes.includes(size)}
              onChange={() => handleSizeChange(size)}
            />
            {size}
          </label>
        ))}
      </div>

      <button className="apply-filter" onClick={handleApply}>
        Apply Filters
      </button>

      <button className="clear-filter" onClick={handleClear}>
        Clear Filters
      </button>
    </aside>
  );
}

export default FilterSideBar;
