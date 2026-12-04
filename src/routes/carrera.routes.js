// .\src\routes\carrera.routes.js
import { Router } from 'express';
import carreraController from '../controllers/carrera.controller.js';

const router = Router();

router.get('/', carreraController.findAll);
router.get('/:id', carreraController.findOne);
router.post('/', carreraController.create);
router.put('/:id', carreraController.update);
router.delete('/:id', carreraController.remove);

export default router;