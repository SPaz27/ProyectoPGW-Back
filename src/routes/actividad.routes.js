// .\src\routes\actividad.routes.js
import { Router } from 'express';
import actividadController from '../controllers/actividad.controller.js';

const router = Router();

router.get('/', actividadController.findAll);
router.get('/club/:clubId', actividadController.findByClub);
router.get('/:id', actividadController.findOne);
router.post('/', actividadController.create);
router.put('/:id', actividadController.update);
router.put('/:id/cancelar', actividadController.cancelar);
router.delete('/:id', actividadController.remove);

export default router;