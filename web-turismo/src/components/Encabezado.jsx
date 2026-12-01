import { NavLink, Link } from "react-router-dom";

function Encabezado({ titulo = "Turismo Imbabura" }) {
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
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Encabezado;