//Muestra mensajes de errores
function MensajeAlerta({ tipo = "info", texto }) {
  if (!texto) return null;

  const claseTipo =
    tipo === "error"
      ? "alerta alerta-error"
      : tipo === "exito"
      ? "alerta alerta-exito"
      : "alerta alerta-info";

  return (
    <div className={claseTipo} role="status" aria-live="polite">
      {texto}
    </div>
  );
}

export default MensajeAlerta;