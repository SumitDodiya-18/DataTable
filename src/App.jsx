import React, { useEffect, useState } from "react";

import "./App.css";

import ProductCard from "./components/ProductCard";
import SearchBar from "./components/SearchBar";
import FilterCategory from "./components/FilterCategory";
import SortProducts from "./components/SortProducts";

function App() {
  const [products, setProducts] = useState([]);

  const [filteredProducts, setFilteredProducts] = useState([]);

  const [categories, setCategories] = useState([]);

  const [searchTerm, setSearchTerm] = useState("");

  const [selectedCategory, setSelectedCategory] = useState("all");

  const [sortOption, setSortOption] = useState("");

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((response) => response.json())
      .then((data) => {
        setProducts(data);
        setFilteredProducts(data);

        const uniqueCategories = [
          "all",
          ...new Set(data.map((item) => item.category)),
        ];

        setCategories(uniqueCategories);
      });
  }, []);

  useEffect(() => {
    let updatedProducts = [...products];

    if (selectedCategory !== "all") {
      updatedProducts = updatedProducts.filter(
        (product) => product.category === selectedCategory
      );
    }

    updatedProducts = updatedProducts.filter((product) =>
      product.title.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (sortOption === "lowToHigh") {
      updatedProducts.sort((a, b) => a.price - b.price);
    }

    if (sortOption === "highToLow") {
      updatedProducts.sort((a, b) => b.price - a.price);
    }

    if (sortOption === "aToZ") {
      updatedProducts.sort((a, b) =>
        a.title.localeCompare(b.title)
      );
    }

    setFilteredProducts(updatedProducts);
  }, [searchTerm, selectedCategory, sortOption, products]);

  return (
    <div className="container">
      <h1>Data Table</h1>

      <SearchBar setSearchTerm={setSearchTerm} />

      <FilterCategory
        categories={categories}
        setSelectedCategory={setSelectedCategory}
      />

      <SortProducts setSortOption={setSortOption} />

      <div className="products-grid">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}

export default App;