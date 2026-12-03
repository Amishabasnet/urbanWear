
import { useState } from "react";
import "./ShopPage.css";

import FilterSideBar from "./FilterSideBar";
import ProductCard from "./ProductCard";
import products from "../../data/products";

function ShopPage({ onAddToCart, onViewDetails }) {
  const [filters, setFilters] = useState({
    category: [],
    price: "",
    sizes: [],
  });
  const [sortOption, setSortOption] = useState("default");
  const [searchItem, setSearchItem] = useState("");

  // Filter products
  const filteredProducts = products.filter((product) => {

    // Category filter
    const categoryMatch =
      filters.category.length === 0 ||
      filters.category.includes(product.category);

    // Price filter
    let priceMatch = true;

    if (filters.price === "under1000") {
      priceMatch = product.price < 1000;
    } 
    else if (filters.price === "1000to2000") {
      priceMatch = product.price >= 1000 && product.price <= 2000;
    } 
    else if (filters.price === "above3000") {
      priceMatch = product.price > 3000;
    }

    // Size filter
    const sizeMatch =
      filters.sizes.length === 0 ||
      filters.sizes.some((size) =>
        product.size?.includes(size)
      );

   // search 
    const searchMatch = product.name.toLowerCase().includes(searchItem.toLowerCase());

    return categoryMatch && priceMatch && sizeMatch && searchMatch;
  });

  // Sort products
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortOption === "lowToHigh") {
      return a.price - b.price
    }

    if (sortOption === "highToLow") {
      return b.price - a.price
    }

    if (sortOption === "name"){
      return a.name.localeCompare(b.name);
    }
    return 0;
  })

 

  // Clear all filters
  const handleClearFilters = () => {
    setFilters({
      category: [],
      price: "",
      sizes: [],
      
    });

    setSearchItem("");
  };

  return (
    <div className="shop-page">

      <div className="shop-heading">
        <h1>Shop All Products</h1>
        <p>Discover your everyday style.</p>
      </div>

      <div className="shop-container">

        {/* Filter Sidebar */}
        <FilterSideBar
          onApplyFilters={setFilters}
          onClearFilters={handleClearFilters}
        />

        {/* Product Listing */}
        <div className="product-section">

          <p className="product-count">
            Showing {filteredProducts.length} products
          </p>

          <div className="shop-search">
            <input type="search"
            placeholder="Search products..."
            value={searchItem}
            onChange={(e) => {
              setSearchItem(e.target.value);
            }} />
          </div>

          <div className="product-toolbar">
            <p className="product-count">
              Showing {sortedProducts.length} products
            </p>

            <select value={sortOption} onChange={(e) => setSortOption(e.target.value)}>
              <option value="default">Sort By: Default</option>
              <option value="lowToHigh">Price: Low to High</option>
              <option value="highToLow">Price: High to Low</option>
              <option value="name">Name: A to Z</option>
            </select>
          </div>

          <div className="product-grid">
            {filteredProducts.length > 0 ? (
              sortedProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={onAddToCart}
                  onViewDetails={onViewDetails}
                />
              ))
            ) : (
              <p className="no-products">
                No products found. Try changing your filters.
              </p>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}

export default ShopPage;
