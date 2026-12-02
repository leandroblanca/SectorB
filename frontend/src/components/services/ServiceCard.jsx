import "./ServiceCard.css";
import { Link } from "react-router-dom";

function ServiceCard({serviceId, image, title,description,price}) {
    
    return(
        <div className="service-card">
            <img
                className="service-image"
                src={image}
                alt={title} />
            <div className="service-info">
                <h3>{title}</h3>
                <span className="service-price">${price}</span>
                <p>{description}</p>
            </div>
            <div className="button-service">
                <Link to={`/book-appointment?service=${encodeURIComponent(serviceId)}`}>
                    Reservar turno
                </Link>
            </div>
        </div>
    )
    
}

export default ServiceCard;
