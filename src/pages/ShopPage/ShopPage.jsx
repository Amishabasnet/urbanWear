
import { useState, useEffect } from "react";
import "./ShopPage.css";
import FilterSideBar from "./FilterSideBar";
import ProductCard from "./ProductCard";

function ShopPage({ onAddToCart, onViewDetails }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [filters, setFilters] = useState({
    category: [],
    price: "",
    sizes: [],
  });

  const [searchTerm, setSearchTerm] = useState("");
  const [sortOption, setSortOption] = useState("default");

  // Fetch products from API
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          "https://fakestoreapi.com/products"
        );

        if (!response.ok) {
          throw new Error("Failed to fetch products");
        }

        const data = await response.json();

        setProducts(data);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // Filter products
  const filteredProducts = products.filter((product) => {
    const categoryMatch =
      filters.category.length === 0 ||
      filters.category.includes(product.category);

    let priceMatch = true;

    if (filters.price === "under1000") {
      priceMatch = product.price < 1000;
    } else if (filters.price === "1000to2000") {
      priceMatch = product.price >= 1000 && product.price <= 2000;
    } else if (filters.price === "above3000") {
      priceMatch = product.price > 3000;
    }

    const sizeMatch =
      filters.sizes.length === 0 ||
      filters.sizes.some((size) => product.size?.includes(size));

    const searchMatch = product.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    return categoryMatch && priceMatch && sizeMatch && searchMatch;
  });

  // Sort products
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortOption === "lowToHigh") return a.price - b.price;
    if (sortOption === "highToLow") return b.price - a.price;
    if (sortOption === "name") return a.title.localeCompare(b.title);
    return 0;
  });

  const handleClearFilters = () => {
    setFilters({ category: [], price: "", sizes: [] });
    setSearchTerm("");
    setSortOption("default");
  };

  return (
    <div className="shop-page">
      <div className="shop-heading">
        <h1>Shop All Products</h1>
        <p>Discover your everyday style.</p>
      </div>

      <div className="shop-container">
        <FilterSideBar
          onApplyFilters={setFilters}
          onClearFilters={handleClearFilters}
        />

        <div className="product-section">
          <div className="shop-toolbar">
            <input
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />

            <select
              value={sortOption}
              onChange={(e) => setSortOption(e.target.value)}
            >
              <option value="default">Default Sorting</option>
              <option value="lowToHigh">Price: Low to High</option>
              <option value="highToLow">Price: High to Low</option>
              <option value="name">Name: A to Z</option>
            </select>
          </div>

          {loading ? (
            <p>Loading products...</p>
          ) : error ? (
            <p className="api-error">{error}</p>
          ) : (
            <>
              <p className="product-count">
                Showing {sortedProducts.length} products
              </p>

              <div className="product-grid">
                {sortedProducts.length > 0 ? (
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
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default ShopPage;
