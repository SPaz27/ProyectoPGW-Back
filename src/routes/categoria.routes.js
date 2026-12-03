// .\src\routes\categoria.routes.js
import { Router } from 'express';
import categoriaController from '../controllers/categoria.controller.js';

const router = Router();

router.get('/', categoriaController.findAll);
router.get('/:id', categoriaController.findOne);
router.post('/', categoriaController.create);
router.put('/:id', categoriaController.update);
router.delete('/:id', categoriaController.remove);

export default router;