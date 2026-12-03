import "./Category.css";

import menImage from "../../assets/men.jpeg";
import womenImage from "../../assets/women.jpeg";
import accessoriesImage from "../../assets/accessories.jpeg";

function Category({ onNavigate }) {
    const categories = [
        {
            id: 1,
            name: "Men",
            image: menImage
        },
        {
            id: 2,
            name: "Women",
            image: womenImage
        },
        {
            id: 3,
            name: "Accessories",
            image: accessoriesImage
        }
    ];

    return (
        <section className="category">
            <h2>Shop by Category</h2>

            <div className="category-container">
                {categories.map((category) => (
                    <div className="category-card" key={category.id}>
                        <img
                            src={category.image}
                            alt={category.name}
                        />

                        <div className="category-content">
                            <h3>{category.name}</h3>
                            <button
                                type="button"
                                onClick={() => onNavigate("shop")}
                            >
                                Explore Collection
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default Category;