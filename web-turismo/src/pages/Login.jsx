import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { supabase } from "../supabaseClient";
import MensajeAlerta from "../components/MensajeAlerta";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [cargando, setCargando] = useState(false);
  const navigate = useNavigate();

  const manejarLogin = async (e) => {
    e.preventDefault();
    setError("");
    setCargando(true);

    const { error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });

    setCargando(false);

    if (error) {
      setError("Credenciales incorrectas. Verifica tu correo y contraseña.");
      return;
    }

    navigate("/tours");
  };

  return (
    <section>
      <div
        className="formulario-caja"
        style={{
          maxWidth: "460px",
          margin: "2.5rem auto",
        }}
      >
        <h1 style={{ marginBottom: "0.35rem" }}>Acceso Administrador</h1>
        <p style={{ marginBottom: "1.25rem", color: "#475569" }}>
          Ingresa tus credenciales para gestionar paquetes y cupos de Turismo
          Imbabura.
        </p>

        {error && <MensajeAlerta tipo="error" texto={error} />}

        <form onSubmit={manejarLogin}>
          <div className="campo">
            <label htmlFor="email">Correo electrónico *</label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="ejemplo@gmail.com"
              required
            />
          </div>

          <div className="campo">
            <label htmlFor="password">Contraseña *</label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
            />
          </div>

          <div
            style={{
              display: "flex",
              gap: "0.75rem",
              alignItems: "center",
              marginTop: "1.25rem",
            }}
          >
            <button
              type="submit"
              className="btn"
              disabled={cargando}
              style={{ flex: 1 }}
            >
              {cargando ? "Verificando..." : "Iniciar sesión"}
            </button>

            <Link to="/tours" className="btn btn-secundario">
              Cancelar
            </Link>
          </div>
        </form>
      </div>
    </section>
  );
}

export default Login;