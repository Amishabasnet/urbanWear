import { useState } from "react";
import ProductDetails from "./pages/ProductDetails/ProductDetails";
// import { Home } from "lucide-react";
import Home from "./pages/Home/Home";
import ShopPage from "./pages/ShopPage/ShopPage";
import Cart from "./pages/Cart/Cart";
import Checkout from "./pages/Checkout/Checkout";
import Footer from "./components/Footer";
import Navbar  from "./components/Navbar";
import Wishlist from "./pages/wishlist/Wishlist";

function App(){

  const [cart, setCart] = useState([]);
  const [selectedProduct, setSelectedPrduct] = useState(null);
  const [currentPage, setCurrentPage] = useState("home");
  const [wishlist, setWishlist] = useState([]);

  // Add product to cart
  const handleAddToCart = (newProduct) => {
    const productToAdd = {
      ...newProduct,
      selectedSize: newProduct.selectedSize ?? newProduct.size?.[0] ?? "One Size",
      quantity: Math.max(1, Number(newProduct.quantity) || 1),
    };

    setCart((prevCart) => {
      const existingProduct = prevCart.find(
        (item) => 
          item.id === productToAdd.id && 
          item.selectedSize === productToAdd.selectedSize
        );

      if (existingProduct) {
        return prevCart.map((item) =>
          item.id === productToAdd.id && item.selectedSize === productToAdd.selectedSize ? {
            ...item,
            quantity: (Number(item.quantity) || 1) + productToAdd.quantity
          } : item
        );
      }

      return [...prevCart, productToAdd];
    });
  }

  // handle Update Quantity
  const handleUpdateQuantity = (id, size, newQuantity) => {
    if (newQuantity < 1) return;

    setCart((prevCart) => 
    prevCart.map((item) => 
    item.id === id && item.selectedSize === size ? {...item, quantity: newQuantity} : item
  ));
  };

  // Remove product from cart
  const handleRemoveItem = (id, size) => {
    setCart((prevCart) => 
    prevCart.filter(
      (item) => 
        !(item.id === id && item.selectedSize === size)
    )
  );
  };
  

  // Navigate between pages
  const handleNavigation = (page) => {
    setCurrentPage(page);
    setSelectedPrduct(null);
  }

  // Total number of products in cart
  const cartCount = cart.reduce(
    (total, item) => total + item.quantity, 0
  );

  const handleToggleWishlist = (product) => {
    setWishlist((prev) => {
      const exists = prev.some((item) => item.id === product.id);

      if (exists) {
        return prev.filter((item) => item.id !== product.id);
      }

      return [...prev, product];
    })
    
  }

  const handleRemoveFromWishlist = (id) => {
    setWishlist((prev) => prev.filter((item) => item.id !== id));
  }

  return(

    <div className="app">

      <Navbar cartCount={cartCount}
      onNavigate={handleNavigation} />

      {selectedProduct ? (
        <ProductDetails 
        product={selectedProduct}
        onAddToCart={handleAddToCart}
        wishlist={wishlist}
        onToggleWishlist={handleToggleWishlist}
        onBack = {() => setSelectedPrduct(null)}/>
        ): currentPage === "home" ? (
          <Home onNavigate={handleNavigation} />
        ) : currentPage === "shop" ? (
          <ShopPage
          onAddToCart={handleAddToCart}
          wishlist={wishlist}
          onToggleWishlist={handleToggleWishlist}
          onViewDetails={setSelectedPrduct}/>
        ) : currentPage === "cart" ? (
          <Cart 
          cart={cart}
          onUpdateQuantity={handleUpdateQuantity}
          onRemoveItem={handleRemoveItem}
          onAddToWishlist={handleToggleWishlist}
          onContinueShopping={() => handleNavigation("shop")}
          onCheckout={() => handleNavigation("checkout")}/>
        ) : currentPage === "checkout" ? (
          <Checkout
          cart={cart}
          onPlaceOrder={() => {
            alert("Order placed successfully!");
            setCart([]);
            handleNavigation("home");
          }} 
          onBackToCart={() => handleNavigation("cart")}/>  
        ) : currentPage === "wishlist" ? (
          <Wishlist
          wishlist={wishlist}
          onRemoveFromWishlist = {handleRemoveFromWishlist}
          onAddToCart = {(product) => {
            setSelectedPrduct(product);
            setCurrentPage("home");
          }}
          onViewDetails={setSelectedPrduct}
          onContinueShopping={() => handleNavigation("shop")}
        />
  ): null }

        <Footer />
    </div>
  )
}
export default App;