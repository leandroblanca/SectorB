import { images } from "../../assets/imagenes.js";
import { Link } from "react-router-dom";
import "./Offer.css"

function Offer() {
    return(
        <section className="offer">
            <div className="offer-content">
                <div className="offer-text">
                    <span>
                        OFERTA EXCLUSIVA
                    </span>
                    <h2>
                        Combo SectorB
                        <strong>20% OFF</strong>
                    </h2>
                    <p>
                        Reserva tu turno los martes y miercoles entre las
                        10:00 y las 14:00 y obtene un descuento exclusivo
                        en cualquier servicio.
                    </p>
                    <Link className="offer-button" to="/book-appointment">
                        Reserva ahora
                    </Link>
                </div>
                <div className="offer-image">
                    <img src={images.peluqueria3} alt="Oferta SectorB" />
                </div>

            </div>
        </section>

        
    )
}
export default Offer;
