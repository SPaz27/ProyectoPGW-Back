// .\src\routes\tipo.routes.js
import { Router } from 'express';
import tipoController from '../controllers/tipo.controller.js';

const router = Router();

router.get('/', tipoController.findAll);
router.get('/:id', tipoController.findOne);
router.post('/', tipoController.create);
router.put('/:id', tipoController.update);
router.delete('/:id', tipoController.remove);

export default router;