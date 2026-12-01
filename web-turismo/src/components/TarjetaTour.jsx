import { Link } from "react-router-dom";
import { obtenerImagenTour } from "../imagenesTours";

function TarjetaTour({ tour }) {
  const imagen = obtenerImagenTour(tour);

  return (
    <article className="tarjeta-tour">
      <img src={imagen.src} alt={imagen.alt} />
      <div className="tarjeta-cuerpo">
        <div className="etiquetas">
          <span className="badge">{tour.canton}</span>
          <span className="badge badge-tipo">{tour.tipo}</span>
        </div>
        <h3>{tour.nombre}</h3>
        <p className="precio">${Number(tour.precio).toFixed(2)} / persona</p>
        <p className="cupos-info">
          {tour.cupos > 0
            ? `Cupos disponibles: ${tour.cupos}`
            : "Sin cupos disponibles"}
        </p>
        <div className="tarjeta-acciones">
          <Link to={`/tour/${tour.id}`} className="btn">
            Ver detalle
          </Link>
        </div>
      </div>
    </article>
  );
}

export default TarjetaTour;