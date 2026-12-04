// .\src\routes\comentarioAnuncio.routes.js
import { Router } from 'express';
import comentarioAnuncioController from '../controllers/comentarioAnuncio.controller.js';

const router = Router();

router.get('/', comentarioAnuncioController.findAll);
router.get('/anuncio/:anuncioId', comentarioAnuncioController.findByAnuncio);
router.get('/:id', comentarioAnuncioController.findOne);
router.post('/', comentarioAnuncioController.create);
router.put('/:id', comentarioAnuncioController.update);
router.delete('/:id', comentarioAnuncioController.remove);

export default router;