import { useState } from "react";
import ProductDetails from "./pages/ProductDetails/ProductDetails";
// import { Home } from "lucide-react";
import Home from "./pages/Home/Home";
import ShopPage from "./pages/ShopPage/ShopPage";
import Cart from "./pages/Cart/Cart";
import Checkout from "./pages/Checkout/Checkout";
import Footer from "./components/Footer";
import Navbar  from "./components/Navbar";

function App(){

  const [cart, setCart] = useState([]);
  const [selectedProduct, setSelectedPrduct] = useState(null);
  const [currentPage, setCurrentPage] = useState("home");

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

  return(

    <div className="app">

      <Navbar cartCount={cartCount}
      onNavigate={handleNavigation} />

      {selectedProduct ? (
        <ProductDetails 
        product={selectedProduct}
        onAddToCart={handleAddToCart}
        onBack = {() => setSelectedPrduct(null)}/>
        ): currentPage === "home" ? (
          <Home onNavigate={handleNavigation} />
        ) : currentPage === "shop" ? (
          <ShopPage
          onAddToCart={handleAddToCart}
          onViewDetails={setSelectedPrduct}/>
        ) : currentPage === "cart" ? (
          <Cart 
          cart={cart}
          onUpdateQuantity={handleUpdateQuantity}
          onRemoveItem={handleRemoveItem}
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
        ) : null}

        <Footer />
    </div>
  )
}
export default App;