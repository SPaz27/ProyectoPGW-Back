// .\src\routes\inscripcionActividad.routes.js
import { Router } from 'express';
import inscripcionActividadController from '../controllers/inscripcionActividad.controller.js';

const router = Router();

router.get('/', inscripcionActividadController.findAll);
router.get('/actividad/:actividadId', inscripcionActividadController.findByActividad);
router.get('/estudiante/:estudianteId', inscripcionActividadController.findByEstudiante);
router.get('/:actividadId/:estudianteId', inscripcionActividadController.findOne);
router.post('/', inscripcionActividadController.create);
router.put('/actividad/:actividadId/marcar-todos', inscripcionActividadController.marcarTodos);
router.put('/actividad/:actividadId/cerrar', inscripcionActividadController.cerrarAsistencia);
router.put('/:actividadId/:estudianteId/asistencia', inscripcionActividadController.marcarAsistencia);
router.delete('/:actividadId/:estudianteId', inscripcionActividadController.remove);

export default router;