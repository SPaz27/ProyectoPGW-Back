// .\src\routes\estudianteInteres.routes.js
import { Router } from 'express';
import estudianteInteresController from '../controllers/estudianteInteres.controller.js';

const router = Router();

router.get('/', estudianteInteresController.findAll);
router.get('/estudiante/:estudianteId', estudianteInteresController.findByEstudiante);
router.get('/:estudianteId/:interesId', estudianteInteresController.findOne);
router.post('/', estudianteInteresController.create);
router.delete('/:estudianteId/:interesId', estudianteInteresController.remove);

export default router;