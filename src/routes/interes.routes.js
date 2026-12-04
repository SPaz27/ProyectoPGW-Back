// .\src\routes\interes.routes.js
import { Router } from 'express';
import interesController from '../controllers/interes.controller.js';

const router = Router();

router.get('/', interesController.findAll);
router.get('/:id', interesController.findOne);
router.post('/', interesController.create);
router.put('/:id', interesController.update);
router.delete('/:id', interesController.remove);

export default router;