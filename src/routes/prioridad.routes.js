// .\src\routes\prioridad.routes.js
import { Router } from 'express';
import prioridadController from '../controllers/prioridad.controller.js';

const router = Router();

router.get('/', prioridadController.findAll);
router.get('/:id', prioridadController.findOne);
router.post('/', prioridadController.create);
router.put('/:id', prioridadController.update);
router.delete('/:id', prioridadController.remove);

export default router;