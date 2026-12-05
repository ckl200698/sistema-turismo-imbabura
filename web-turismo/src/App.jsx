import { BrowserRouter, Routes, Route } from "react-router-dom";
import Encabezado from "./components/Encabezado";
import PiePagina from "./components/PiePagina";
import Inicio from "./pages/Inicio";
import Tours from "./pages/Tours";
import DetalleTour from "./pages/DetalleTour";
import ReservaTour from "./pages/ReservaTour";
import NuevoTour from "./pages/NuevoTour";
import Reservas from "./pages/Reservas";
import NoEncontrado from "./pages/NoEncontrado";
import Login from "./pages/Login";

function App() {
  return (
    <BrowserRouter>
      <div className="layout">
        <Encabezado titulo="Turismo Imbabura" />
        <main className="contenedor">
          <Routes>
            <Route path="/" element={<Inicio />} />
            <Route path="/tours" element={<Tours />} />
            <Route path="/tour/:id" element={<DetalleTour />} />
            <Route path="/reserva/:id" element={<ReservaTour />} />
            <Route path="/reservas" element={<Reservas />} />
            <Route path="/nuevo" element={<NuevoTour />} />
            <Route path="*" element={<NoEncontrado />} />
            <Route path="/login" element={<Login/>} />
          </Routes>
        </main>
        <PiePagina agencia="Agencia Turismo Imbabura" anio={2026} />
      </div>
    </BrowserRouter>
  );
}

export default App;