import productImage from "../assets/promo.jpg";
import "./PromotionalBanner.css";

function PromotionalBanner(){
    return(
        <div className="banner-content" style={{backgroundImage: `url(${productImage})`}}>
            
            <div className="banner-container">
                <h5>LIMITED TIME OFFER</h5>
                <h1>Style More. Spend Less.</h1> 
                <h1>Up to <span>40%</span> OFF</h1>
                <p>Upgrade your wardrobe with exclusive deals on selected styles.</p>
                <h3>SHOP THE SALE</h3>
            </div>
            
        </div>
    )
}
export default PromotionalBanner;