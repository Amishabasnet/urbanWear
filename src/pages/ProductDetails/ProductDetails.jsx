
import { Heart } from "lucide-react";
import { useState } from "react";
import "./ProductDetails.css";

function ProductDetails({
  product,
  onAddToCart,
  wishlist = [],
  onToggleWishlist,
}) {
  const [selectedSize, setSelectedSize] = useState("");
  const [quantity, setQuantity] = useState(1);
  const isFavorite = wishlist.some((item) => item.id === product.id);

  const handleAddToCart = () => {
    if (!selectedSize) {
      alert("Please select a size");
      return;
    }

    onAddToCart({
      ...product,
      selectedSize,
      quantity
    });

    alert("Product added to cart!");
  };

  return (
    <div className="product-details-page">
      <div className="product-details-container">

        <div className="product-gallery">
          <img
            src={product.image}
            alt={product.name}
          />
        </div>

        <div className="product-info">

          <div className="product-category">
            {product.category}
          </div>

          <h1>{product.name}</h1>

          <div className="detail-price">
            <span>
              Rs. {Number(product.price).toLocaleString("en-IN")}
            </span>

            {product.originalPrice && (
              <span>
                Rs. {Number(product.originalPrice).toLocaleString("en-IN")}
              </span>
            )}

            {product.originalPrice && (
              <span className="discount">
                {Math.round(
                  ((product.originalPrice - product.price) /
                    product.originalPrice) * 100
                )}% OFF
              </span>
            )}
          </div>

          <p className="product-description">
            {product.description}
          </p>

          <div className="size-selection">
            <h3>Select Size</h3>

            <div className="size-options">
              {(product.size?.length ? product.size : ["S", "M", "L", "XL"]).map((size) => (
                <button
                  key={size}
                  className={selectedSize === size ? "selected" : ""}
                  onClick={() => setSelectedSize(size)}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <div className="quantity-selection">
            <h3>Quantity</h3>

            <div className="quantity-control">
              <button
                onClick={() =>
                  setQuantity((prev) => Math.max(1, prev - 1))
                }
              >
                -
              </button>

              <span>{quantity}</span>

              <button
                onClick={() => setQuantity((prev) => prev + 1)}
              >
                +
              </button>
            </div>
          </div>

          <div className="product-actions">
            <button
              className="details-add-cart"
              disabled={!selectedSize}
              onClick={handleAddToCart}
            >
              Add to Cart
            </button>

            <button
              className={`wishlist-button ${wishlist.some((item) => item.id === product.id) ? "active" : ""}`}
              onClick={() => onToggleWishlist(product)}
              aria-label="Toggle wishlist"
              aria-pressed={isFavorite}
            >
              <Heart
                fill={isFavorite ? "currentColor" : "none"}
              />
            </button>
          </div>

          <p className="shipping-info">
            Free shipping on orders above Rs. 3,000.
          </p>

        </div>
      </div>
    </div>
  );
}

export default ProductDetails;
