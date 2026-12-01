import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import MensajeAlerta from "../components/MensajeAlerta";
import { obtenerImagenTour } from "../imagenesTours";

const API_URL = "http://localhost:3000";

function DetalleTour() {
  const { id } = useParams();
  const [tour, setTour] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [errorApi, setErrorApi] = useState("");
  const [nuevosCupos, setNuevosCupos] = useState("");
  const [alertaCupos, setAlertaCupos] = useState(null);

  useEffect(() => {
    const cargarDetalle = async () => {
      setCargando(true);
      setErrorApi("");
      try {
        const respuesta = await fetch(`${API_URL}/tours/${id}`);
        if (respuesta.status === 404) {
          throw new Error("El tour solicitado no existe.");
        }
        if (!respuesta.ok) {
          throw new Error("Error al consultar el detalle del tour.");
        }
        const datos = await respuesta.json();
        setTour(datos);
      } catch (error) {
        setErrorApi(
          error.message || "No se pudo conectar con la API para cargar el tour."
        );
      } finally {
        setCargando(false);
      }
    };

    cargarDetalle();
  }, [id]);

  const actualizarCupos = async (e) => {
    e.preventDefault();
    setAlertaCupos(null);

    try {
      const respuesta = await fetch(`${API_URL}/tours/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ cupos: Number(nuevosCupos) })
      });

      const datos = await respuesta.json();
      if (!respuesta.ok) {
        throw new Error(datos.error || "Error al actualizar los cupos.");
      }

      setTour(datos.tour);
      setNuevosCupos("");
      setAlertaCupos({
        tipo: "exito",
        texto: "Cupos actualizados correctamente."
      });
    } catch (error) {
      setAlertaCupos({
        tipo: "error",
        texto: error.message
      });
    }
  };

  if (cargando) {
    return <MensajeAlerta tipo="info" texto="Cargando..." />;
  }

  if (errorApi) {
    return (
      <section>
        <MensajeAlerta tipo="error" texto={errorApi} />
        <Link to="/tours" className="btn">
          Volver al catálogo
        </Link>
      </section>
    );
  }

  const imagen = obtenerImagenTour(tour);

  return (
    <section>
      <div style={{ marginBottom: "1rem" }}>
        <Link to="/tours" className="btn btn-secundario">
          &larr; Volver a tours
        </Link>
      </div>

      <article className="detalle-caja">
        <img src={imagen.src} alt={imagen.alt} />
        <div className="detalle-info">
          <div className="etiquetas">
            <span className="badge">{tour.canton}</span>
            <span className="badge badge-tipo">{tour.tipo}</span>
          </div>
          <h1>{tour.nombre}</h1>
          <p>{tour.descripcion}</p>
          <p className="precio">
            Tarifa: ${Number(tour.precio).toFixed(2)} USD por persona
          </p>
          <p>
            <strong>Cupos disponibles:</strong>{" "}
            {tour.cupos > 0 ? `${tour.cupos} plazas` : "Agotado (0 cupos)"}
          </p>

          <div>
            {tour.cupos > 0 ? (
              <Link to={`/reserva/${tour.id}`} className="btn btn-acento">
                Reservar este tour
              </Link>
            ) : (
              <button type="button" className="btn" disabled>
                Sin cupos disponibles
              </button>
            )}
          </div>

          <div
            className="gestion-cupos"
            style={{
              marginTop: "1.5rem",
              padding: "1rem",
              border: "1px solid #d9e2ec",
              borderRadius: "8px",
              backgroundColor: "#f8fafc"
            }}
          >
            <h2>Gestión de Cupos</h2>
            <form
              onSubmit={actualizarCupos}
              style={{
                display: "flex",
                gap: "0.5rem",
                alignItems: "center",
                flexWrap: "wrap"
              }}
            >
              <label htmlFor="input-cupos" className="sr-only" hidden>
                Nueva cantidad de cupos
              </label>
              <input
                id="input-cupos"
                type="number"
                min="0"
                required
                placeholder="Ej. 20"
                value={nuevosCupos}
                onChange={(e) => setNuevosCupos(e.target.value)}
                style={{ maxWidth: "140px" }}
              />
              <button type="submit" className="btn">
                Actualizar cupos
              </button>
            </form>
            {alertaCupos && (
              <div style={{ marginTop: "0.75rem" }}>
                <MensajeAlerta
                  tipo={alertaCupos.tipo}
                  texto={alertaCupos.texto}
                />
              </div>
            )}
          </div>
        </div>
      </article>
    </section>
  );
}

export default DetalleTour;