// app.js
import express from 'express';
import cors from 'cors';

import actividadRoutes from './src/routes/actividad.routes.js';
import anuncioRoutes from './src/routes/anuncio.routes.js';
import carreraRoutes from './src/routes/carrera.routes.js';
import categoriaRoutes from './src/routes/categoria.routes.js';
import clubRoutes from './src/routes/club.routes.js';
import comentarioAnuncioRoutes from './src/routes/comentarioAnuncio.routes.js';
import estadoRoutes from './src/routes/estado.routes.js';
import estudianteRoutes from './src/routes/estudiante.routes.js';
import estudianteInteresRoutes from './src/routes/estudianteInteres.routes.js';
import galeriaRoutes from './src/routes/galeria.routes.js';
import historialCambiosClubRoutes from './src/routes/historialCambiosClub.routes.js';
import inscripcionActividadRoutes from './src/routes/inscripcionActividad.routes.js';
import interesRoutes from './src/routes/interes.routes.js';
import lugarRoutes from './src/routes/lugar.routes.js';
import membresiaRoutes from './src/routes/membresia.routes.js';
import pabellonRoutes from './src/routes/pabellon.routes.js';
import prioridadRoutes from './src/routes/prioridad.routes.js';
import rolInternoRoutes from './src/routes/rolInterno.routes.js';
import tipoRoutes from './src/routes/tipo.routes.js';
import tokenRestablecimientoRoutes from './src/routes/tokenRestablecimiento.routes.js';
import usuarioRoutes from './src/routes/usuario.routes.js';

const app = express();

app.use(express.json());
app.use(cors());

app.get('/', (req, resp) => {
  return resp.status(200).json({ message: 'HEALTHY', code: 200 });
});

// Rutas de la API
app.use('/api/actividades', actividadRoutes);
app.use('/api/anuncios', anuncioRoutes);
app.use('/api/carreras', carreraRoutes);
app.use('/api/categorias', categoriaRoutes);
app.use('/api/clubes', clubRoutes);
app.use('/api/comentarios-anuncio', comentarioAnuncioRoutes);
app.use('/api/estados', estadoRoutes);
app.use('/api/estudiantes', estudianteRoutes);
app.use('/api/estudiante-intereses', estudianteInteresRoutes);
app.use('/api/galerias', galeriaRoutes);
app.use('/api/historial-cambios-club', historialCambiosClubRoutes);
app.use('/api/inscripciones-actividad', inscripcionActividadRoutes);
app.use('/api/intereses', interesRoutes);
app.use('/api/lugares', lugarRoutes);
app.use('/api/membresias', membresiaRoutes);
app.use('/api/pabellones', pabellonRoutes);
app.use('/api/prioridades', prioridadRoutes);
app.use('/api/roles-internos', rolInternoRoutes);
app.use('/api/tipos', tipoRoutes);
app.use('/api/tokens-restablecimiento', tokenRestablecimientoRoutes);
app.use('/api/usuarios', usuarioRoutes);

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
