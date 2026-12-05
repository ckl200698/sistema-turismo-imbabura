import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { createClient } from "@supabase/supabase-js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_KEY
);

// Middleware para verificar el token JWT enviado desde Supabase Auth
async function verificarAdmin(req, res, next) {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        error: "No autorizado. Inicia sesión como administrador."
      });
    }

    const token = authHeader.split(" ")[1];
    const {
      data: { user },
      error
    } = await supabase.auth.getUser(token);

    if (error || !user) {
      return res.status(401).json({
        error: "Token inválido o sesión expirada."
      });
    }

    req.user = user;
    next();
  } catch (err) {
    return res.status(401).json({
      error: "Error al verificar la sesión de administrador."
    });
  }
}

// 1. GET /tours y GET /tours?buscar=texto
app.get("/tours", async (req, res) => {
  try {
    const { buscar } = req.query;
    let query = supabase.from("tours").select("*").order("id", { ascending: true });

    if (buscar && buscar.trim() !== "") {
      const texto = buscar.trim();
      query = query.or(`nombre.ilike.%${texto}%,canton.ilike.%${texto}%`);
    }

    const { data, error } = await query;
    if (error) throw error;

    return res.status(200).json(data);
  } catch (err) {
    return res.status(500).json({ error: "Error al obtener los tours", detalle: err.message });
  }
});

// 2. GET /tours/:id
app.get("/tours/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const { data, error } = await supabase
      .from("tours")
      .select("*")
      .eq("id", id)
      .single();

    if (error || !data) {
      return res.status(404).json({ error: "Tour no encontrado" });
    }

    return res.status(200).json(data);
  } catch (err) {
    return res.status(404).json({ error: "Tour no encontrado" });
  }
});

// 3. POST /tours (Protegido con token de administrador)
app.post("/tours", verificarAdmin, async (req, res) => {
  try {
    const { nombre, canton, tipo, precio, cupos, descripcion, imagen_url } = req.body;

    if (
      !nombre ||
      !canton ||
      !tipo ||
      precio === undefined ||
      cupos === undefined ||
      !descripcion ||
      Number(precio) <= 0 ||
      Number(cupos) < 0
    ) {
      return res.status(400).json({
        error: "Faltan campos obligatorios o los valores de precio/cupos no son válidos"
      });
    }

    const nuevoTour = {
      nombre: nombre.trim(),
      canton: canton.trim(),
      tipo: tipo.trim(),
      precio: Number(precio),
      cupos: Number(cupos),
      descripcion: descripcion.trim(),
      imagen_url: imagen_url ? imagen_url.trim() : null
    };

    const { data, error } = await supabase
      .from("tours")
      .insert([nuevoTour])
      .select()
      .single();

    if (error) throw error;

    return res.status(201).json(data);
  } catch (err) {
    return res.status(500).json({ error: "Error al registrar el tour", detalle: err.message });
  }
});

// PATCH /tours/:id - Actualizar cupos disponibles de un tour (CU-11 - Protegido con token)
app.patch("/tours/:id", verificarAdmin, async (req, res) => {
  const { id } = req.params;
  const { cupos } = req.body;

  if (cupos === undefined || Number.isNaN(Number(cupos)) || Number(cupos) < 0) {
    return res.status(400).json({
      error: "La cantidad de cupos debe ser un número mayor o igual a 0"
    });
  }

  try {
    const { data, error } = await supabase
      .from("tours")
      .update({ cupos: Number(cupos) })
      .eq("id", id)
      .select()
      .single();

    if (error) {
      return res.status(400).json({
        error: "No se pudieron actualizar los cupos del tour",
        detalle: error.message
      });
    }

    res.status(200).json({
      mensaje: "Cupos actualizados correctamente",
      tour: data
    });
  } catch (err) {
    res.status(500).json({
      error: "Error interno del servidor",
      detalle: err.message
    });
  }
});

// 4. POST /reservas
app.post("/reservas", async (req, res) => {
  try {
    const { tour_id, nombre, correo, fecha, personas } = req.body;

    if (!tour_id || !nombre || !correo || !fecha || !personas || Number(personas) < 1) {
      return res.status(400).json({
        error: "Faltan datos obligatorios para registrar la reserva"
      });
    }

    const { data: tour, error: tourError } = await supabase
      .from("tours")
      .select("*")
      .eq("id", tour_id)
      .single();

    if (tourError || !tour) {
      return res.status(404).json({ error: "El tour seleccionado no existe" });
    }

    const cantidadPersonas = Number(personas);

    if (tour.cupos < cantidadPersonas) {
      return res.status(400).json({
        error: `No hay cupos suficientes. Cupos disponibles: ${tour.cupos}`
      });
    }

    const total = Number((tour.precio * cantidadPersonas).toFixed(2));

    const { data: reservaCreada, error: reservaError } = await supabase
      .from("reservas")
      .insert([
        {
          tour_id: Number(tour_id),
          nombre: nombre.trim(),
          correo: correo.trim(),
          fecha,
          personas: cantidadPersonas,
          total
        }
      ])
      .select()
      .single();

    if (reservaError) throw reservaError;

    const cuposActualizados = tour.cupos - cantidadPersonas;
    const { error: updateError } = await supabase
      .from("tours")
      .update({ cupos: cuposActualizados })
      .eq("id", tour_id);

    if (updateError) throw updateError;

    return res.status(201).json({
      mensaje: "Reserva registrada exitosamente",
      reserva: reservaCreada,
      cupos_restantes: cuposActualizados
    });
  } catch (err) {
    return res.status(500).json({ error: "Error al procesar la reserva", detalle: err.message });
  }
});

// GET /reservas - Consultar todas las reservas con el nombre del tour
app.get("/reservas", async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("reservas")
      .select("*, tours(nombre, canton)")
      .order("id", { ascending: false });

    if (error) {
      return res.status(500).json({
        error: "Error al obtener las reservas",
        detalle: error.message
      });
    }

    res.status(200).json(data);
  } catch (err) {
    res.status(500).json({
      error: "Error interno del servidor",
      detalle: err.message
    });
  }
});

// PATCH /reservas/:id - Marcar una reserva como asistida
app.patch("/reservas/:id", async (req, res) => {
  const { id } = req.params;
  const { estado } = req.body;

  try {
    const { data, error } = await supabase
      .from("reservas")
      .update({ estado: estado || "asistida" })
      .eq("id", id)
      .select()
      .single();

    if (error) {
      return res.status(400).json({
        error: "No se pudo actualizar el estado de la reserva",
        detalle: error.message
      });
    }

    res.status(200).json({
      mensaje: "Estado de reserva actualizado",
      reserva: data
    });
  } catch (err) {
    res.status(500).json({
      error: "Error interno del servidor",
      detalle: err.message
    });
  }
});

app.listen(PORT, () => {
  console.log(`Servidor API Turismo Imbabura corriendo en http://localhost:${PORT}`);
});