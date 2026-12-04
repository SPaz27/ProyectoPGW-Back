// .\src\routes\estudiante.routes.js
import { Router } from 'express';
import estudianteController from '../controllers/estudiante.controller.js';

const router = Router();

router.get('/', estudianteController.findAll);
router.get('/:id', estudianteController.findOne);
router.post('/', estudianteController.create);
router.put('/:id', estudianteController.update);
router.delete('/:id', estudianteController.remove);

export default router;