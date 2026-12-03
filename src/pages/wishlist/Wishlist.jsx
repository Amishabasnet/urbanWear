import { Heart, ShoppingBag, Trash2 } from "lucide-react";
import "./Wishlist.css";

function Wishlist({
    wishlist = [],
    onRemoveFromWishlist,
    onViewDetails,
    onContinueShopping
}){
    return (
        <div className="wishlist-page">

            <div className="wishlist-heading">
                <h1>My Wishlist</h1>
                <p>Your favorite stylesm all in one place.</p>
            </div>

            {wishlist.length === 0 ? (
                <div className="empty-checklist">
                    <Heart size={45} strokeWidth={1.5}/>

                    <h2>Your wishlist is empty.</h2>

                    <p>Save your favorite products and find them here later.</p>

                    <button onClick={onContinueShopping}>Continue Shopping</button>
                </div>
                ) : (
                    <>
                    <p className="wishlist-count">
                        {wishlist.length} Saved Products
                    </p>

                    <div className="wishlist-grid">
                        {wishlist.map((product) =>(
                            <div className="wishlist-card" key={product.id}>

                                <div className="wishlist-image" key={product.id}>
                                    <img src={product.image} alt={product.name}/>

                                    <button className="remove-wishlist" type="button"
                                    onClick={(e) => {
                                        e.preventDefault();
                                        onRemoveFromWishlist(product.id);
                                    }} 
                                    aria-label="Remove from wishlist">
                                        <Trash2 size={18} />
                                    </button>
                                </div>

                                <div className="wishlist-product-info">
                                    <h3>{product.name}</h3>

                                    <p className="wishlist-price">
                                        Rs. {Number(product.price).toLocaleString("en-IN")}
                                    </p>

                                    <div className="wishlist-actions">
                                        <button className="view-product"
                                        onClick={() => onViewDetails(product)}>
                                            View Details
                                        </button>

                                        <button className="wishlist-add-cart"
                                        onClick={() => onViewDetails(product)}>
                                            <ShoppingBag size={16}/>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                    </>
                )}
        </div>
    )
}
export default Wishlist;