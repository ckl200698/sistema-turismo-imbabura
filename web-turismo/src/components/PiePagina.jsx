function PiePagina({ agencia = "Agencia Turismo Imbabura", anio = 2026 }) {
  return (
    <footer className="pie">
      <p>
        &copy; {anio} {agencia} — Provincia de los Lagos, Ecuador. Todos los derechos reservados.
      </p>
    </footer>
  );
}

export default PiePagina;