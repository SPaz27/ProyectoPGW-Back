// app.js
import express from 'express';
import cors from 'cors';

import categoriaRoutes from './src/routes/categoria.routes.js'

const app = express();

app.use(express.json());
app.use(cors());
app.use('/api/categorias', categoriaRoutes);

app.get('/', (req, resp) => {
  return resp.status(200).json({ message: 'HEALTHY', code: 200 });
});

// Rutas de la API (pendientes de montar desde ./src/routes)

// Handler 404 para rutas no encontradas
app.use((req, resp) => {
  return resp.status(404).json({
    success: false,
    message: `Ruta no encontrada: ${req.method} ${req.originalUrl}`
  });
});

// Middleware global de manejo de errores
app.use((err, req, resp, next) => {
  console.error(err);
  const status = err.status || err.statusCode || 500;
  return resp.status(status).json({
    success: false,
    message: err.message || 'Error interno del servidor.'
  });
});

export default app;
