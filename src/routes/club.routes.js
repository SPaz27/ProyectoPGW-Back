// .\src\routes\club.routes.js
import { Router } from 'express';
import clubController from '../controllers/club.controller.js';

const router = Router();

router.get('/', clubController.findAll);
router.get('/slug/:slug', clubController.findBySlug);
router.get('/:id', clubController.findOne);
router.post('/', clubController.create);
router.put('/:id', clubController.update);
router.put('/:id/configurar', clubController.configurar);
router.put('/:id/aprobar', clubController.aprobar);
router.put('/:id/rechazar', clubController.rechazar);
router.put('/:id/suspender', clubController.suspender);
router.put('/:id/reactivar', clubController.reactivar);
router.delete('/:id', clubController.remove);

export default router;