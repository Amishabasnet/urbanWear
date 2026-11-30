import { Mail, MapPin, Phone } from "lucide-react";
import "./Footer.css";

function Footer(){
    return (
        <footer className="footer">
            <div className="footer-container">

                <div className="footer-brand">
                    <h2>URBAN WEAR.</h2>
                    <p>Wear Your Identify.
                        <br />
                        Discover your style with our latest fashion collections.
                    </p>
                </div>

                <div className="footer-links">
                    <a href="/">Home</a>
                    <a href="/shop">Shop All</a>
                    <a href="/about">About Us</a>
                    <a href="/contact">Contact Us</a>
                </div>
            </div>

            <div className="footer-contact">
                <h3>Contact Us</h3>
                <p>
                    <Mail />
                    support@urbanwear.com</p>

                <p>
                    <Phone />
                    +977 9800000000
                </p>

                <p>
                    <MapPin />
                    Nepal
                </p>
            </div>
            
            <div className="footer-bottom">
                <p>
                    © 2026 Urban Wear. All Rights Reserved.
                </p>

                <p>Designed with style. Made for you.</p>
            </div>

        </footer>
    )
}
export default Footer;