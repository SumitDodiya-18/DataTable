import React from "react";

function FilterCategory({ categories, setSelectedCategory }) {
  return (
    <select onChange={(e) => setSelectedCategory(e.target.value)}>
      {categories.map((category, index) => (
        <option key={index} value={category}>
          {category}
        </option>
      ))}
    </select>
  );
}

export default FilterCategory;