import { Link } from "react-router-dom";

function NoEncontrado() {
  return (
    <section style={{ textAlign: "center", padding: "3rem 1rem" }}>
      <h1>404 - Página no encontrada</h1>
      <p style={{ margin: "1rem 0 1.5rem", color: "#475569" }}>
        La ruta que intentas visitar no existe dentro del portal de Turismo en
        Imbabura.
      </p>
      <Link to="/" className="btn">
        Volver al inicio
      </Link>
    </section>
  );
}

export default NoEncontrado;