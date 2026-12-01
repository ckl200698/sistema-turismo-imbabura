import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import MensajeAlerta from "../components/MensajeAlerta";

const API_URL = "http://localhost:3000";

function ReservaTour() {
  const { id } = useParams();
  const [tour, setTour] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [errorCarga, setErrorCarga] = useState("");

  const [nombre, setNombre] = useState("");
  const [correo, setCorreo] = useState("");
  const [fecha, setFecha] = useState("");
  const [personas, setPersonas] = useState(1);

  const [errores, setErrores] = useState({});
  const [mensajeResultado, setMensajeResultado] = useState(null);
  const [enviando, setEnviando] = useState(false);

  const hoyISO = new Date().toISOString().split("T")[0];

  useEffect(() => {
    const obtenerTour = async () => {
      setCargando(true);
      try {
        const res = await fetch(`${API_URL}/tours/${id}`);
        if (!res.ok) throw new Error("No se encontró el tour para reservar.");
        const data = await res.json();
        setTour(data);
      } catch (err) {
        setErrorCarga(
          err.message || "No se pudo conectar con la API del servidor."
        );
      } finally {
        setCargando(false);
      }
    };
    obtenerTour();
  }, [id]);

  const validarFormulario = () => {
    const nuevosErrores = {};
    const regexCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!nombre.trim()) {
      nuevosErrores.nombre = "El nombre completo es obligatorio.";
    }
    if (!correo.trim()) {
      nuevosErrores.correo = "El correo electrónico es obligatorio.";
    } else if (!regexCorreo.test(correo.trim())) {
      nuevosErrores.correo = "Ingresa un formato de correo válido.";
    }
    if (!fecha) {
      nuevosErrores.fecha = "Debes seleccionar una fecha para el tour.";
    } else if (fecha < hoyISO) {
      nuevosErrores.fecha = "La fecha no puede ser anterior a hoy.";
    }

    const numPersonas = Number(personas);
    if (!personas || numPersonas < 1) {
      nuevosErrores.personas = "Debe reservar al menos 1 persona.";
    } else if (tour && numPersonas > tour.cupos) {
      nuevosErrores.personas = `No puede superar los ${tour.cupos} cupos disponibles.`;
    }

    setErrores(nuevosErrores);
    return Object.keys(nuevosErrores).length === 0;
  };

  const manejarEnvio = async (e) => {
    e.preventDefault();
    setMensajeResultado(null);

    if (!validarFormulario()) return;

    setEnviando(true);
    try {
      const respuesta = await fetch(`${API_URL}/reservas`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          tour_id: Number(id),
          nombre: nombre.trim(),
          correo: correo.trim(),
          fecha,
          personas: Number(personas),
        }),
      });

      const datos = await respuesta.json();

      if (!respuesta.ok) {
        setMensajeResultado({
          tipo: "error",
          texto: datos.error || "No se pudo registrar la reserva.",
        });
        return;
      }

      // Actualizar cupos mostrados y limpiar formulario
      setTour((prev) => ({
        ...prev,
        cupos: datos.cupos_restantes,
      }));
      setNombre("");
      setCorreo("");
      setFecha("");
      setPersonas(1);
      setErrores({});
      setMensajeResultado({
        tipo: "exito",
        texto: `¡Reserva confirmada! Total pagado: $${Number(
          datos.reserva.total
        ).toFixed(2)}. Cupos restantes: ${datos.cupos_restantes}.`,
      });
    } catch (error) {
      setMensajeResultado({
        tipo: "error",
        texto: "Error de conexión con el servidor al enviar la reserva.",
      });
    } finally {
      setEnviando(false);
    }
  };

  if (cargando) return <MensajeAlerta tipo="info" texto="Cargando..." />;
  if (errorCarga) {
    return (
      <section>
        <MensajeAlerta tipo="error" texto={errorCarga} />
        <Link to="/tours" className="btn">
          Volver a tours
        </Link>
      </section>
    );
  }

  const totalPagar = (Number(tour.precio) * (Number(personas) || 0)).toFixed(2);

  return (
    <section>
      <div className="formulario-caja">
        <h1>Reservar: {tour.nombre}</h1>
        <p style={{ marginBottom: "1rem", color: "#475569" }}>
          Cantón: <strong>{tour.canton}</strong> | Precio por persona:{" "}
          <strong>${Number(tour.precio).toFixed(2)}</strong> | Cupos
          disponibles: <strong>{tour.cupos}</strong>
        </p>

        {mensajeResultado && (
          <MensajeAlerta
            tipo={mensajeResultado.tipo}
            texto={mensajeResultado.texto}
          />
        )}

        <form onSubmit={manejarEnvio} noValidate>
          <div className="campo">
            <label htmlFor="res-nombre">Nombre completo *</label>
            <input
              id="res-nombre"
              type="text"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              placeholder="Ej. María Fernanda López"
            />
            {errores.nombre && (
              <span className="error-campo">{errores.nombre}</span>
            )}
          </div>

          <div className="campo">
            <label htmlFor="res-correo">Correo electrónico *</label>
            <input
              id="res-correo"
              type="email"
              value={correo}
              onChange={(e) => setCorreo(e.target.value)}
              placeholder="correo@ejemplo.com"
            />
            {errores.correo && (
              <span className="error-campo">{errores.correo}</span>
            )}
          </div>

          <div className="campo">
            <label htmlFor="res-fecha">Fecha del tour *</label>
            <input
              id="res-fecha"
              type="date"
              min={hoyISO}
              value={fecha}
              onChange={(e) => setFecha(e.target.value)}
            />
            {errores.fecha && (
              <span className="error-campo">{errores.fecha}</span>
            )}
          </div>

          <div className="campo">
            <label htmlFor="res-personas">Número de personas *</label>
            <input
              id="res-personas"
              type="number"
              min="1"
              max={tour.cupos}
              value={personas}
              onChange={(e) => setPersonas(e.target.value)}
            />
            {errores.personas && (
              <span className="error-campo">{errores.personas}</span>
            )}
          </div>

          <div className="resumen-total">
            Total a pagar (${Number(tour.precio).toFixed(2)} &times;{" "}
            {Number(personas) || 0}): <strong>${totalPagar} USD</strong>
          </div>

          <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
            <button
              type="submit"
              className="btn btn-acento"
              disabled={enviando || tour.cupos === 0}
            >
              {enviando ? "Procesando..." : "Confirmar reserva"}
            </button>
            <Link to={`/tour/${tour.id}`} className="btn btn-secundario">
              Cancelar
            </Link>
          </div>
        </form>
      </div>
    </section>
  );
}

export default ReservaTour;