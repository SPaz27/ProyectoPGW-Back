// .\src\routes\membresia.routes.js
import { Router } from 'express';
import membresiaController from '../controllers/membresia.controller.js';

const router = Router();

router.get('/', membresiaController.findAll);
router.get('/club/:clubId', membresiaController.findByClub);
router.get('/estudiante/:estudianteId', membresiaController.findByEstudiante);
router.get('/:clubId/:estudianteId', membresiaController.findOne);
router.post('/', membresiaController.create);
router.put('/club/:clubId/responder', membresiaController.responder);
router.put('/:clubId/:estudianteId/rol', membresiaController.cambiarRol);
router.put('/:clubId/:estudianteId/retirar', membresiaController.retirarMiembro);
router.delete('/:clubId/:estudianteId', membresiaController.remove);

export default router;