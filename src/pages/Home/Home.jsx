import "./Home.css";
import heroImage from "../../assets/hero.jpg";

function Home() {
    return (
        <div className="home" id="home">

            {/* Navbar */}
            <nav className="navbar">
                <div className="logo">
                    <h1>
                        urban<span>Wear</span>
                    </h1>
                </div>

                <ul className="nav-links">
                    <li><a href="#home">Home</a></li>
                    <li><a href="#shops">Shop</a></li>
                    <li><a href="#wishlist">Wishlist</a></li>
                    <li><a href="#cart">Cart</a></li>
                    <li><a href="#register">Get Started</a></li>
                </ul>
            </nav>

            {/* Hero Section */}
            <section
                className="hero"
                style={{ backgroundImage: `url(${heroImage})` }}
            >
                <div className="hero-overlay"></div>

                <div className="home-container">
                    <p className="hero-tagline">
                        STYLE THAT SPEAKS FOR YOU
                    </p>

                    <h1>
                        Dress Better.
                        <br />
                        Feel Greater.
                    </h1>

                    <p className="hero-description">
                        Discover the latest fashion trends and upgrade
                        your wardrobe with style.
                    </p>

                    <a href="#shops" className="shop-button">
                        Shop Now →
                    </a>
                </div>
            </section>

        </div>
    );
}

export default Home;
