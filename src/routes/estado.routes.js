// .\src\routes\estado.routes.js
import { Router } from 'express';
import estadoController from '../controllers/estado.controller.js';

const router = Router();

router.get('/', estadoController.findAll);
router.get('/:id', estadoController.findOne);
router.post('/', estadoController.create);
router.put('/:id', estadoController.update);
router.delete('/:id', estadoController.remove);

export default router;