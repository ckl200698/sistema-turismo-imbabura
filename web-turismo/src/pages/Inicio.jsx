import { Link } from "react-router-dom";

function Inicio() {
  return (
    <section>
      <div className="hero">
        <h1>Descubre Imbabura, la Provincia de los Lagos</h1>
        <p>
          Explora lagunas volcánicas, cascadas sagradas, mercados artesanales
          y montañas andinas en Ibarra, Otavalo, Cotacachi y Antonio Ante con
          guías locales certificados.
        </p>
        <Link to="/tours" className="btn btn-acento">
          Explorar catálogo de tours
        </Link>
      </div>

      <h2>Accesos rápidos</h2>
      <div className="accesos-rapidos">
        <article className="acceso-card">
          <h3>Catálogo de Tours</h3>
          <p>
            Consulta todos nuestros paquetes turísticos disponibles, precios y
            cupos en tiempo real.
          </p>
          <br />
          <Link to="/tours" className="btn">
            Ver tours
          </Link>
        </article>

        <article className="acceso-card">
          <h3>Buscar por Cantón</h3>
          <p>
            Filtra experiencias en Otavalo, Cotacachi o Ibarra según el destino
            que prefieras visitar.
          </p>
          <br />
          <Link to="/tours" className="btn">
            Buscar destinos
          </Link>
        </article>

        <article className="acceso-card">
          <h3>Gestión de Agencia</h3>
          <p>
            ¿Eres parte del equipo? Publica nuevos paquetes turísticos en el
            catálogo oficial.
          </p>
          <br />
          <Link to="/nuevo" className="btn btn-secundario">
            Registrar tour
          </Link>
        </article>
      </div>
    </section>
  );
}

export default Inicio;