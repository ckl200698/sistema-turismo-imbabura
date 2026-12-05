import { useState, useEffect } from "react";
import { NavLink, Link, useNavigate } from "react-router-dom";
import { supabase } from "../supabaseClient";

function Encabezado({ titulo = "Turismo Imbabura" }) {
  const [sesion, setSesion] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSesion(session);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSesion(session);
    });

    return () => subscription.unsubscribe();
  }, []);

  const manejarCerrarSesion = async () => {
    await supabase.auth.signOut();
    setSesion(null);
    navigate("/tours");
  };

  return (
    <header className="encabezado">
      <div className="encabezado-contenido">
        <Link to="/" className="marca">
          {titulo}
        </Link>
        <nav aria-label="Navegación principal">
          <ul className="nav-lista">
            <li>
              <NavLink
                to="/"
                end
                className={({ isActive }) =>
                  isActive ? "nav-link activo" : "nav-link"
                }
              >
                Inicio
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/tours"
                className={({ isActive }) =>
                  isActive ? "nav-link activo" : "nav-link"
                }
              >
                Tours
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/reservas"
                className={({ isActive }) =>
                  isActive ? "nav-link activo" : "nav-link"
                }
              >
                Reservas
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/nuevo"
                className={({ isActive }) =>
                  isActive ? "nav-link activo" : "nav-link"
                }
              >
                Registrar tour
              </NavLink>
            </li>
            <li>
              {sesion ? (
                <button
                  type="button"
                  onClick={manejarCerrarSesion}
                  className="nav-link"
                  style={{
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    font: "inherit",
                  }}
                >
                  Cerrar sesión
                </button>
              ) : (
                <NavLink
                  to="/login"
                  className={({ isActive }) =>
                    isActive ? "nav-link activo" : "nav-link"
                  }
                >
                  Iniciar sesión
                </NavLink>
              )}
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Encabezado;