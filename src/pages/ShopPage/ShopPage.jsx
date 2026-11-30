import "./ShopPage.css";

function ShopPage(){
    return (
        <div className="shop-page">

            <section className="shop-hero">
                <div className="shop-hero-content">
                    <h1>Our Products</h1>
                    <p>Explore the latest fashion collection.</p>
                </div>
            </section>

            <section className="shop-container">
                <aside className="filter-sidebar">
                    <h2>Filter By</h2>
                </aside>

                <div className="products-section">
                    <h2>Our Products</h2>
                </div>
            </section>
        </div>
    )
}
export default ShopPage;