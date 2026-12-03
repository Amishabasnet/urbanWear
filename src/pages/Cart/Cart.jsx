
import { Heart } from "lucide-react";
import "./Cart.css";

function Cart({
  cart = [],
  onUpdateQuantity = () => {},
  onRemoveItem = () => {},
  onAddToWishlist = () => {},
  onContinueShopping = () => {},
  onCheckout = () => {},
}) {
  const safeCart = Array.isArray(cart) ? cart : [];

  const subtotal = safeCart.reduce((total, item) => {
    const price = Number(item.price) || 0;
    const quantity = Math.max(1, Number(item.quantity) || 1);
    return total + price * quantity;
  }, 0);

  const shipping = subtotal === 0 || subtotal >= 3000 ? 0 : 150;
  const total = subtotal + shipping;

  return (
    <div className="cart-page">
      <div className="cart-heading">
        <h1>Shopping Cart</h1>
        <p>Review your selected items</p>
      </div>

      {safeCart.length === 0 ? (
        <div className="empty-cart">
          <h2>Your Cart is Empty</h2>
          <p>You haven't added any products yet.</p>
          <button
            type="button"
            className="continue-shopping"
            onClick={onContinueShopping}
          >
            Continue Shopping
          </button>
        </div>
      ) : (
        <div className="cart-container">
          <div className="cart-items">
            <div className="cart-table-heading">
              <span>Product</span>
              <span>Price</span>
              <span>Quantity</span>
              <span>Total</span>
            </div>

            {safeCart.map((item) => {
              const price = Number(item.price) || 0;
              const quantity = Math.max(1, Number(item.quantity) || 1);
              const itemKey = `${item.id ?? "item"}-${item.selectedSize ?? "default"}`;

              return (
                <div className="cart-item" key={itemKey}>
                  <div className="cart-product">
                    <img src={item.image} alt={item.name} />

                    <div>
                      <h3>{item.name}</h3>
                      <p>Size: {item.selectedSize || "N/A"}</p>

                      <div className="cart-item-actions">
                        <button
                          type="button"
                          className="remove-item"
                          onClick={() =>
                            onRemoveItem(item.id, item.selectedSize)
                          }
                        >
                          Remove
                        </button>

                        <button
                          type="button"
                          className="wishlist-cart-button"
                          onClick={() => onAddToWishlist(item)}
                        >
                          <Heart size={15} />
                          Add to Wishlist
                        </button>
                      </div>
                    </div>
                  </div>

                  <p className="cart-price">
                    Rs. {price.toLocaleString("en-IN")}
                  </p>

                  <div className="cart-quantity">
                    <button
                      type="button"
                      onClick={() =>
                        onUpdateQuantity(
                          item.id,
                          item.selectedSize,
                          quantity - 1
                        )
                      }
                      disabled={quantity <= 1}
                    >
                      -
                    </button>

                    <span>{quantity}</span>

                    <button
                      type="button"
                      onClick={() =>
                        onUpdateQuantity(
                          item.id,
                          item.selectedSize,
                          quantity + 1
                        )
                      }
                    >
                      +
                    </button>
                  </div>

                  <p className="cart-total">
                    Rs. {(price * quantity).toLocaleString("en-IN")}
                  </p>
                </div>
              );
            })}

            <button
              type="button"
              className="continue-shopping"
              onClick={onContinueShopping}
            >
              Continue Shopping
            </button>
          </div>

          <div className="cart-summary">
            <h2>Order Summary</h2>

            <div className="summary-row">
              <span>Subtotal</span>
              <span>Rs. {subtotal.toLocaleString("en-IN")}</span>
            </div>

            <div className="summary-row">
              <span>Shipping</span>
              <span>{shipping === 0 ? "Free" : `Rs. ${shipping}`}</span>
            </div>

            <div className="summary-total">
              <span>Total</span>
              <span>Rs. {total.toLocaleString("en-IN")}</span>
            </div>

            <button
              type="button"
              className="checkout-button"
              onClick={onCheckout}
            >
              Proceed to Checkout
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Cart;
