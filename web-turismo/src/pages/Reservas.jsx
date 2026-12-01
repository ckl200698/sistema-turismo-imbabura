import { useState, useEffect } from "react";
import MensajeAlerta from "../components/MensajeAlerta";

const API_URL = "http://localhost:3000";

function Reservas() {
  const [reservas, setReservas] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [errorApi, setErrorApi] = useState("");

  const cargarReservas = async () => {
    setCargando(true);
    setErrorApi("");
    try {
      const respuesta = await fetch(`${API_URL}/reservas`);
      if (!respuesta.ok) {
        throw new Error("No se pudo obtener el listado de reservas.");
      }
      const datos = await respuesta.json();
      setReservas(datos);
    } catch (error) {
      setErrorApi(
        error.message || "Error de conexión al consultar las reservas."
      );
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    cargarReservas();
  }, []);

  const marcarAsistida = async (id) => {
    try {
      const respuesta = await fetch(`${API_URL}/reservas/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ estado: "asistida" })
      });

      if (!respuesta.ok) {
        throw new Error("No se pudo actualizar la reserva.");
      }

      setReservas((prev) =>
        prev.map((r) => (r.id === id ? { ...r, estado: "asistida" } : r))
      );
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <section>
      <h1>Listado de Reservas Registradas</h1>
      <p>Historial de reservaciones y control de asistencia a los tours.</p>

      {cargando && <MensajeAlerta tipo="info" texto="Cargando reservas..." />}
      {errorApi && <MensajeAlerta tipo="error" texto={errorApi} />}

      {!cargando && !errorApi && reservas.length === 0 && (
        <MensajeAlerta
          tipo="info"
          texto="Aún no existen reservas registradas."
        />
      )}

      {!cargando && !errorApi && reservas.length > 0 && (
        <div style={{ overflowX: "auto" }}>
          <table
            className="tabla-reservas"
            style={{ width: "100%", borderCollapse: "collapse", marginTop: "1rem" }}
          >
            <thead>
              <tr style={{ backgroundColor: "#0f4c5c", color: "#fff", textAlign: "left" }}>
                <th style={{ padding: "0.75rem" }}>ID</th>
                <th style={{ padding: "0.75rem" }}>Tour</th>
                <th style={{ padding: "0.75rem" }}>Cliente</th>
                <th style={{ padding: "0.75rem" }}>Fecha</th>
                <th style={{ padding: "0.75rem" }}>Personas</th>
                <th style={{ padding: "0.75rem" }}>Total</th>
                <th style={{ padding: "0.75rem" }}>Estado</th>
                <th style={{ padding: "0.75rem" }}>Acción</th>
              </tr>
            </thead>
            <tbody>
              {reservas.map((res) => {
                const esAsistida = res.estado === "asistida";
                return (
                  <tr key={res.id} style={{ borderBottom: "1px solid #d9e2ec" }}>
                    <td style={{ padding: "0.75rem" }}>#{res.id}</td>
                    <td style={{ padding: "0.75rem" }}>
                      {res.tours?.nombre || `Tour #${res.tour_id}`}
                    </td>
                    <td style={{ padding: "0.75rem" }}>{res.nombre}</td>
                    <td style={{ padding: "0.75rem" }}>{res.fecha}</td>
                    <td style={{ padding: "0.75rem" }}>{res.personas}</td>
                    <td style={{ padding: "0.75rem" }}>
                      <strong>${Number(res.total).toFixed(2)}</strong>
                    </td>
                    <td style={{ padding: "0.75rem" }}>
                      <span
                        className="badge"
                        style={{
                          backgroundColor: esAsistida ? "#d1fae5" : "#fef3c7",
                          color: esAsistida ? "#065f46" : "#92400e"
                        }}
                      >
                        {esAsistida ? "Asistida" : "Pendiente"}
                      </span>
                    </td>
                    <td style={{ padding: "0.75rem" }}>
                      {!esAsistida ? (
                        <button
                          type="button"
                          className="btn"
                          onClick={() => marcarAsistida(res.id)}
                        >
                          Marcar asistida
                        </button>
                      ) : (
                        <span style={{ color: "#065f46", fontWeight: "bold" }}>
                          ✓ Completada
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

export default Reservas;