import "./Home.css";
import heroImage from "../../assets/hero.jpg";
import Category from "../../components/Home/Category";
import FeaturedCollection from "../../components/Home/FeaturedCollection";
import PromotionalBanner from "../../components/Home/PromotionalBanner";
import WhyChooseUs from "../../components/Home/WhyChooseUs";
import Newsletter from "../../components/Home/Newsletter";

function Home({ onNavigate }) {
    return (
        <div className="home" id="home">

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

                    <button
                        type="button"
                        className="shop-button"
                        onClick={() => onNavigate("shop")}
                    >
                        Shop Now →
                    </button>
                </div>
            </section>

            <Category onNavigate={onNavigate} />
            <FeaturedCollection />
            <PromotionalBanner onNavigate={onNavigate} />
            <WhyChooseUs />
            <Newsletter />
        </div>
    );
}

export default Home;
