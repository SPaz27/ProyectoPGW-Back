// .\src\routes\anuncio.routes.js
import { Router } from 'express';
import anuncioController from '../controllers/anuncio.controller.js';

const router = Router();

router.get('/', anuncioController.findAll);
router.get('/club/:clubId', anuncioController.findByClub);
router.get('/:id', anuncioController.findOne);
router.post('/', anuncioController.create);
router.put('/:id', anuncioController.update);
router.put('/:id/fijar', anuncioController.fijar);
router.delete('/:id', anuncioController.remove);

export default router;