import { useState } from "react";
import "./Newsletter.css";

function Newsletter(){
    const [email, setEmail] = useState("");

    const handleSubscribe = (e) => {
        e.preventDefault();

        if(!email.trim()){
            alert("Please enter your email address");
            return;
        }

        alert("Thank you for subscribing to Urban Wear!");
        setEmail("");
    };

    return (
        <div className="newsletter">
            <div className="newsletter-content">
                <span className="newsletter-label">STAY CONNECTED</span>
                
                <h2>Stay Ahead of the Trend.</h2>
                <p>Get updates on new arrivals, exclusive offers and the latest fashion drops.</p>

                <form onSubmit={handleSubscribe}>
                    <input type="email"
                    placeholder="Enter your email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required />

                    <button type="submit">Subscribe Now</button>
                </form>

                <small>By subscribing, you agree to receive updates from Urban Wear.</small>
            </div>
        </div>
    )
}

export default Newsletter;