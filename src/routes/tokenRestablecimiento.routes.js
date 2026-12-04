// .\src\routes\tokenRestablecimiento.routes.js
import { Router } from 'express';
import tokenRestablecimientoController from '../controllers/tokenRestablecimiento.controller.js';

const router = Router();

router.get('/', tokenRestablecimientoController.findAll);
router.get('/:id', tokenRestablecimientoController.findOne);
router.post('/', tokenRestablecimientoController.create);
router.post('/restablecer', tokenRestablecimientoController.restablecer);
router.delete('/:id', tokenRestablecimientoController.remove);

export default router;