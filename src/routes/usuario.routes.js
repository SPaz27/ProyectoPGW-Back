// .\src\routes\usuario.routes.js
import { Router } from 'express';
import usuarioController from '../controllers/usuario.controller.js';

const router = Router();

router.get('/', usuarioController.findAll);
router.get('/:id', usuarioController.findOne);
router.post('/', usuarioController.create);
router.post('/login', usuarioController.login);
router.put('/:id', usuarioController.update);
router.put('/:id/password', usuarioController.cambiarPassword);
router.put('/:id/verificar', usuarioController.verificarCorreo);
router.put('/:id/bloquear', usuarioController.bloquear);
router.put('/:id/desbloquear', usuarioController.desbloquear);
router.delete('/:id', usuarioController.remove);

export default router;