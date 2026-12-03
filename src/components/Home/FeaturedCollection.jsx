
import menImage from "../../assets/men.jpeg";
import womenImage from "../../assets/women.jpeg";
import accessoriesImage from "../../assets/accessories.jpeg";
import "./FeaturedCollection.css"

function FeaturedCollection(){
    const products = [
        {
            id: 1,
            name: "Classic T-Shirt",
            price: 1200,
            image: menImage
        },
        {
            id: 2,
            name: "Casual Hoodie",
            price: 2500,
            image: womenImage
        },
        {
            id: 3,
            name: "Denim Jacket",
            price: 3500,
            image: menImage
        },
        {
            id: 4,
            name: "Casual Sneakers",
            price: 4000,
            image: accessoriesImage
        }
    ];
    return(
        <section className="featured-collection">
            <div className="featured-header">
                <h1>Featured Collection</h1>
                <p>Discover our latest styles and popular picks.</p>
            </div>

            <div className="featured-container">
                {products.map((product) => (
                    <div className="featured-card" key={product.id}>
                        <img src={product.image} alt={product.name} />

                        <div className="featured-content">
                            <h3>{product.name}</h3>
                            <p>Rs. {product.price}</p>
                        </div>
                    </div>
                ))}
            </div> 
        </section>
    )
}
export default FeaturedCollection;