// .\src\routes\galeria.routes.js
import { Router } from 'express';
import galeriaController from '../controllers/galeria.controller.js';

const router = Router();

router.get('/', galeriaController.findAll);
router.get('/club/:clubId', galeriaController.findByClub);
router.get('/:id', galeriaController.findOne);
router.post('/', galeriaController.create);
router.put('/:id', galeriaController.update);
router.delete('/:id', galeriaController.remove);

export default router;