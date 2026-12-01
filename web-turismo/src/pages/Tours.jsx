import { useState, useEffect } from "react";
import TarjetaTour from "../components/TarjetaTour";
import MensajeAlerta from "../components/MensajeAlerta";

const API_URL = "http://localhost:3000";

function Tours() {
  const [tours, setTours] = useState([]);
  const [busqueda, setBusqueda] = useState("");
  const [cargando, setCargando] = useState(true);
  const [errorApi, setErrorApi] = useState("");

  const obtenerTours = async (textoBuscar = "") => {
    setCargando(true);
    setErrorApi("");
    try {
      const endpoint = textoBuscar.trim()
        ? `${API_URL}/tours?buscar=${encodeURIComponent(textoBuscar.trim())}`
        : `${API_URL}/tours`;

      const respuesta = await fetch(endpoint);
      if (!respuesta.ok) {
        throw new Error("No se pudo obtener la lista de tours");
      }
      const datos = await respuesta.json();
      setTours(datos);
    } catch (error) {
      setErrorApi(
        "No se pudo conectar con el servidor de tours. Verifica que la API esté encendida."
      );
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    obtenerTours();
  }, []);

  const manejarBusqueda = (e) => {
    e.preventDefault();
    obtenerTours(busqueda);
  };

  const limpiarBusqueda = () => {
    setBusqueda("");
    obtenerTours("");
  };

  return (
    <section>
      <h1>Catálogo de Tours en Imbabura</h1>
      <p>Filtra los paquetes turísticos por nombre del recorrido o cantón.</p>

      <form className="barra-busqueda" onSubmit={manejarBusqueda} role="search">
        <label htmlFor="input-buscar" className="sr-only" hidden>
          Buscar tour por nombre o cantón
        </label>
        <input
          id="input-buscar"
          type="text"
          placeholder="Ej. Cuicocha, Otavalo, Ibarra..."
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
        />
        <button type="submit" className="btn">
          Buscar
        </button>
        {busqueda && (
          <button
            type="button"
            className="btn btn-secundario"
            onClick={limpiarBusqueda}
          >
            Limpiar
          </button>
        )}
      </form>

      {cargando && <MensajeAlerta tipo="info" texto="Cargando..." />}
      {errorApi && <MensajeAlerta tipo="error" texto={errorApi} />}

      {!cargando && !errorApi && tours.length === 0 && (
        <MensajeAlerta
          tipo="info"
          texto="No se encontraron tours que coincidan con tu búsqueda."
        />
      )}

      {!cargando && !errorApi && tours.length > 0 && (
        <div className="grid-tours">
          {tours.map((tour) => (
            <TarjetaTour key={tour.id} tour={tour} />
          ))}
        </div>
      )}
    </section>
  );
}

export default Tours;