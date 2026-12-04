// .\src\routes\historialCambiosClub.routes.js
import { Router } from 'express';
import historialCambiosClubController from '../controllers/historialCambiosClub.controller.js';

const router = Router();

router.get('/', historialCambiosClubController.findAll);
router.get('/club/:clubId', historialCambiosClubController.findByClub);
router.get('/:id', historialCambiosClubController.findOne);
router.post('/', historialCambiosClubController.create);
router.delete('/:id', historialCambiosClubController.remove);

export default router;