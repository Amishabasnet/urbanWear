import {RefreshCcw, ShieldCheck, Truck} from  "lucide-react";
import "./WhyChooseUs.css";
const features = [
    {
        id:1,
        icon: <Truck />,
        title: "Fast Delivery",
        description: "Get your favorite styles delivered to your doorstep."
    },
    {
        id:2,
        icon: <ShieldCheck />,
        title: "Secure Payment",
        description: "Safe and reliable payment experience."
    },
    {
        id:3,
        icon: <RefreshCcw />,
        title: "Easy Returns",
        description: "Hassle-free returns and exchanges."
    }
]

function WhyChooseUs(){
    return(
        <section className="why-choose-us">
            
            <div className="why-heading">
                <h2>Why Choose <br />
                Urban Wear?</h2>
            </div>

            <div className="features-container">
                {features.map((feature) => (
                    <div className="feature" key={feature.id}>

                        <div className="feature-icon">{feature.icon}</div>

                    <div className="feature-content">
                        <h3>{feature.title}</h3>
                        <p>{feature.description}</p>
                    </div>
                    </div>
                ))}
            </div>
        </section>
    )
}
export default WhyChooseUs;