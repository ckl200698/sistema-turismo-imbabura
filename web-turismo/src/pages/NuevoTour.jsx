import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import MensajeAlerta from "../components/MensajeAlerta";
import { supabase } from "../supabaseClient";

const API_URL = "http://localhost:3000";

function NuevoTour() {
  const navigate = useNavigate();
  const [sesion, setSesion] = useState(null);
  const [verificandoSesion, setVerificandoSesion] = useState(true);

  const [nombre, setNombre] = useState("");
  const [canton, setCanton] = useState("");
  const [tipo, setTipo] = useState("lago");
  const [precio, setPrecio] = useState("");
  const [cupos, setCupos] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [imagenUrl, setImagenUrl] = useState("");

  const [errores, setErrores] = useState({});
  const [mensajeResultado, setMensajeResultado] = useState(null);
  const [enviando, setEnviando] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (!session) {
        navigate("/login");
      } else {
        setSesion(session);
        setVerificandoSesion(false);
      }
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!session) {
        navigate("/login");
      } else {
        setSesion(session);
      }
    });

    return () => subscription.unsubscribe();
  }, [navigate]);

  const validar = () => {
    const nuevosErrores = {};
    if (!nombre.trim()) nuevosErrores.nombre = "El nombre del tour es obligatorio.";
    if (!canton.trim()) nuevosErrores.canton = "El cantón es obligatorio.";
    if (!tipo.trim()) nuevosErrores.tipo = "Selecciona una categoría.";
    if (!precio || Number(precio) <= 0) {
      nuevosErrores.precio = "El precio debe ser mayor a 0.";
    }
    if (cupos === "" || Number(cupos) < 1) {
      nuevosErrores.cupos = "Debe ingresar al menos 1 cupo disponible.";
    }
    if (!descripcion.trim()) {
      nuevosErrores.descripcion = "La descripción del recorrido es obligatoria.";
    }

    setErrores(nuevosErrores);
    return Object.keys(nuevosErrores).length === 0;
  };

  const manejarSubmit = async (e) => {
    e.preventDefault();
    setMensajeResultado(null);

    if (!sesion) {
      navigate("/login");
      return;
    }

    if (!validar()) return;

    setEnviando(true);
    try {
      const res = await fetch(`${API_URL}/tours`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${sesion.access_token}`,
        },
        body: JSON.stringify({
          nombre: nombre.trim(),
          canton: canton.trim(),
          tipo,
          precio: Number(precio),
          cupos: Number(cupos),
          descripcion: descripcion.trim(),
          imagen_url: imagenUrl.trim() || null,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setMensajeResultado({
          tipo: "error",
          texto: data.error || "No se pudo registrar el paquete turístico.",
        });
        return;
      }

      // Limpiar formulario tras éxito
      setNombre("");
      setCanton("");
      setTipo("lago");
      setPrecio("");
      setCupos("");
      setDescripcion("");
      setImagenUrl("");
      setErrores({});
      setMensajeResultado({
        tipo: "exito",
        texto: `Tour "${data.nombre}" registrado correctamente en el catálogo.`,
      });
    } catch (error) {
      setMensajeResultado({
        tipo: "error",
        texto: "No se pudo conectar con la API para guardar el tour.",
      });
    } finally {
      setEnviando(false);
    }
  };

  if (verificandoSesion) {
    return <MensajeAlerta tipo="info" texto="Verificando sesión..." />;
  }

  return (
    <section>
      <div className="formulario-caja">
        <h1>Registrar Nuevo Tour</h1>
        <p style={{ marginBottom: "1rem", color: "#475569" }}>
          Completa los datos para incorporar un nuevo paquete turístico de
          Imbabura.
        </p>

        {mensajeResultado && (
          <MensajeAlerta
            tipo={mensajeResultado.tipo}
            texto={mensajeResultado.texto}
          />
        )}

        <form onSubmit={manejarSubmit} noValidate>
          <div className="campo">
            <label htmlFor="tour-nombre">Nombre del tour *</label>
            <input
              id="tour-nombre"
              type="text"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              placeholder="Ej. Laguna de San Pablo y Mirador El Lechero"
            />
            {errores.nombre && (
              <span className="error-campo">{errores.nombre}</span>
            )}
          </div>

          <div className="campo">
            <label htmlFor="tour-canton">Cantón *</label>
            <select
              id="tour-canton"
              value={canton}
              onChange={(e) => setCanton(e.target.value)}
            >
              <option value="">-- Selecciona un cantón --</option>
              <option value="Ibarra">Ibarra</option>
              <option value="Otavalo">Otavalo</option>
              <option value="Cotacachi">Cotacachi</option>
              <option value="Antonio Ante">Antonio Ante</option>
              <option value="Pimampiro">Pimampiro</option>
              <option value="Urcuquí">Urcuquí</option>
            </select>
            {errores.canton && (
              <span className="error-campo">{errores.canton}</span>
            )}
          </div>

          <div className="campo">
            <label htmlFor="tour-tipo">Categoría / Tipo *</label>
            <select
              id="tour-tipo"
              value={tipo}
              onChange={(e) => setTipo(e.target.value)}
            >
              <option value="lago">Lago / Laguna</option>
              <option value="cascada">Cascada</option>
              <option value="mercado">Mercado / Cultura</option>
              <option value="montaña">Montaña / Senderismo</option>
            </select>
            {errores.tipo && <span className="error-campo">{errores.tipo}</span>}
          </div>

          <div className="campo">
            <label htmlFor="tour-precio">Precio por persona (USD) *</label>
            <input
              id="tour-precio"
              type="number"
              step="0.01"
              min="1"
              value={precio}
              onChange={(e) => setPrecio(e.target.value)}
              placeholder="Ej. 25.00"
            />
            {errores.precio && (
              <span className="error-campo">{errores.precio}</span>
            )}
          </div>

          <div className="campo">
            <label htmlFor="tour-cupos">Cupos disponibles *</label>
            <input
              id="tour-cupos"
              type="number"
              min="1"
              value={cupos}
              onChange={(e) => setCupos(e.target.value)}
              placeholder="Ej. 15"
            />
            {errores.cupos && (
              <span className="error-campo">{errores.cupos}</span>
            )}
          </div>

          <div className="campo">
            <label htmlFor="tour-desc">Descripción del recorrido *</label>
            <textarea
              id="tour-desc"
              rows="3"
              value={descripcion}
              onChange={(e) => setDescripcion(e.target.value)}
              placeholder="Incluye actividades, duración y recomendaciones..."
            />
            {errores.descripcion && (
              <span className="error-campo">{errores.descripcion}</span>
            )}
          </div>

          <div className="campo">
            <label htmlFor="tour-img">URL de imagen (opcional)</label>
            <input
              id="tour-img"
              type="url"
              value={imagenUrl}
              onChange={(e) => setImagenUrl(e.target.value)}
              placeholder="https://..."
            />
          </div>

          <button type="submit" className="btn" disabled={enviando}>
            {enviando ? "Guardando..." : "Registrar tour"}
          </button>
        </form>
      </div>
    </section>
  );
}

export default NuevoTour;