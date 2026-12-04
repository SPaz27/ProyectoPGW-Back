// .\src\routes\rolInterno.routes.js
import { Router } from 'express';
import rolInternoController from '../controllers/rolInterno.controller.js';

const router = Router();

router.get('/', rolInternoController.findAll);
router.get('/:id', rolInternoController.findOne);
router.post('/', rolInternoController.create);
router.put('/:id', rolInternoController.update);
router.delete('/:id', rolInternoController.remove);

export default router;