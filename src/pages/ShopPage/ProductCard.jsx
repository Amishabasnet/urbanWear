
import { useState } from "react";
import { Heart } from "lucide-react";
import "./ProductCard.css";

const ProductCard = ({ product, onAddToCart, onViewDetails }) => {
  const [isFavorite, setIsFavorite] = useState(false);

  if (!product) return null;

  return (
    <div className="product-card">
      <div className="product-image">
        <img src={product.image} alt={product.name} />

        {product.isNew && (
          <span className="new-badge">NEW</span>
        )}

        {product.discount && (
          <span className="discount-badge">
            {product.discount}
          </span>
        )}

        <button
          className={`wishlist-btn ${isFavorite ? "active" : ""}`}
          onClick={() => setIsFavorite(!isFavorite)}
          aria-label="Toggle wishlist"
        >
          <Heart
            size={20}
            fill={isFavorite ? "currentColor" : "none"}
          />
        </button>
      </div>

      <div className="product-info">
        <p className="product-category">
          {product.category}
        </p>

        <h3>{product.name}</h3>

        <div className="product-price">
          <span className="current-price">
            Rs. {Number(product.price ?? 0).toLocaleString("en-IN")}
          </span>

          {product.oldPrice != null && (
            <span className="old-price">
              Rs. {Number(product.oldPrice).toLocaleString("en-IN")}
            </span>
          )}
        </div>

        <button
          className="add-cart-btn"
          onClick={() =>
            onAddToCart?.({
              ...product,
              selectedSize: product.size?.[0] ?? "One Size",
              quantity: 1,
            })
          }
        >
          Add to Cart
        </button>
        <button
          className="view-details-btn"
          onClick={() => onViewDetails?.(product)}
        >
          Choose Size &amp; Quantity
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
