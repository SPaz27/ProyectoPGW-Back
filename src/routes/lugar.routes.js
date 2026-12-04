// .\src\routes\lugar.routes.js
import { Router } from 'express';
import lugarController from '../controllers/lugar.controller.js';

const router = Router();

router.get('/', lugarController.findAll);
router.get('/:id', lugarController.findOne);
router.post('/', lugarController.create);
router.put('/:id', lugarController.update);
router.delete('/:id', lugarController.remove);

export default router;