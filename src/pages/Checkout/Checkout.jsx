
import "./Checkout.css";

function Checkout({ cart, onPlaceOrder, onBackToCart }) {
  const items = Array.isArray(cart) ? cart : [];
  const subtotal = items.reduce(
    (total, item) =>
      total + (Number(item.price) || 0) * Math.max(1, Number(item.quantity) || 1),
    0
  );

  const shipping = subtotal === 0 || subtotal >= 3000 ? 0 : 150;
  const total = subtotal + shipping;

  const handleSubmit = (e) => {
    e.preventDefault();

    if (items.length === 0) {
      alert("Your cart is empty!");
      return;
    }

    onPlaceOrder();
  };

  return (
    <div className="checkout-page">
      <div className="checkout-heading">
        <h1>Checkout</h1>
        <p>Complete your order below.</p>
      </div>

      <div className="checkout-container">

        {/* Checkout Form */}
        <form className="checkout-form" onSubmit={handleSubmit}>

          <section className="checkout-section">
            <h2>Contact Information</h2>

            <label>Full Name</label>
            <input
              type="text"
              placeholder="Enter your full name"
              required
            />

            <label>Email Address</label>
            <input
              type="email"
              placeholder="Enter your email"
              required
            />

            <label>Phone Number</label>
            <input
              type="tel"
              placeholder="Enter your phone number"
              pattern="[0-9]{10}"
              title="Enter a 10-digit phone number"
              required
            />
          </section>

          <section className="checkout-section">
            <h2>Shipping Address</h2>

            <label>Address</label>
            <input
              type="text"
              placeholder="Street, house number"
              required
            />

            <label>City</label>
            <input
              type="text"
              placeholder="Enter your city"
              required
            />

            <label>Province</label>
            <select required defaultValue="">
              <option value="" disabled>Select Province</option>
              <option>Koshi Province</option>
              <option>Madhesh Province</option>
              <option>Bagmati Province</option>
              <option>Gandaki Province</option>
              <option>Lumbini Province</option>
              <option>Karnali Province</option>
              <option>Sudurpashchim Province</option>
            </select>

            <label>Postal Code</label>
            <input
              type="text"
              placeholder="Enter postal code"
              required
            />
          </section>

          <section className="checkout-section">
            <h2>Payment Method</h2>

            <label className="payment-option">
              <input
                type="radio"
                name="payment"
                value="cod"
                defaultChecked
              />
              Cash on Delivery
            </label>

            <label className="payment-option">
              <input
                type="radio"
                name="payment"
                value="online"
              />
              Online Payment
            </label>
          </section>

          <button type="submit" className="place-order-button">
            Place Order
          </button>

          <button
            type="button"
            className="back-to-cart"
            onClick={onBackToCart}
          >
            ← Back to Cart
          </button>

        </form>

        {/* Order Summary */}
        <div className="checkout-summary">
          <h2>Your Order</h2>

          {items.map((item) => {
            const quantity = Math.max(1, Number(item.quantity) || 1);
            const size = item.selectedSize ?? item.size?.[0] ?? "One Size";

            return (
            <div
              className="checkout-product"
              key={`${item.id}-${size}`}
            >
              <img src={item.image} alt={item.name} />

              <div className="checkout-product-info">
                <h3>{item.name}</h3>
                <p>Size: {size}</p>
                <p>Quantity: {quantity}</p>
              </div>

              <span>
                Rs. {((Number(item.price) || 0) * quantity).toLocaleString("en-IN")}
              </span>
            </div>
            );
          })}

          <div className="checkout-total-row">
            <span>Subtotal</span>
            <span>Rs. {subtotal.toLocaleString("en-IN")}</span>
          </div>

          <div className="checkout-total-row">
            <span>Shipping</span>
            <span>{shipping === 0 ? "Free" : `Rs. ${shipping}`}</span>
          </div>

          <div className="checkout-grand-total">
            <span>Total</span>
            <span>Rs. {total.toLocaleString("en-IN")}</span>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Checkout;
