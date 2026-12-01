# Sistema Web de Turismo Imbabura

Aplicación web full-stack para la promoción, consulta y gestión de paquetes turísticos y reservaciones en la provincia de Imbabura (Ecuador).

## Tecnologías Utilizadas

- **Frontend:** React + Vite (`web-turismo`)
- **Backend / API REST:** Node.js + Express.js (`api-turismo`)
- **Base de Datos:** PostgreSQL en Supabase

## Estructura del Proyecto

- `api-turismo/`: Servidor REST con Express.js y conexión a Supabase.
- `web-turismo/`: Aplicación cliente en React + Vite con vistas de catálogo, detalle de tour, formulario de reserva y control de asistencia.

## Ejecución del Proyecto

1. **Backend (`api-turismo`):**
   - Instalar dependencias: `npm install`
   - Configurar variables en `.env`: `SUPABASE_URL`, `SUPABASE_KEY` y `PORT=3000`
   - Iniciar servidor: `node index.js`

2. **Frontend (`web-turismo`):**
   - Instalar dependencias: `npm install`
   - Iniciar aplicación: `npm run dev`

## Endpoints de la API

| Método | Endpoint | Descripción |
| :--- | :--- | :--- |
| `GET` | `/tours` | Lista todos los tours (admite filtro `?buscar=`) |
| `GET` | `/tours/:id` | Obtiene el detalle de un tour |
| `POST` | `/tours` | Registra un nuevo paquete turístico |
| `PATCH` | `/tours/:id` | Actualiza los cupos disponibles de un tour |
| `GET` | `/reservas` | Consulta el listado de reservas |
| `POST` | `/reservas` | Registra una reserva y descuenta cupos |
| `PATCH` | `/reservas/:id` | Cambia el estado de una reserva (ej. `asistida`) |