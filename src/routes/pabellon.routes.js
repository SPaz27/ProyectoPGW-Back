// .\src\routes\pabellon.routes.js
import { Router } from 'express';
import pabellonController from '../controllers/pabellon.controller.js';

const router = Router();

router.get('/', pabellonController.findAll);
router.get('/:id', pabellonController.findOne);
router.post('/', pabellonController.create);
router.put('/:id', pabellonController.update);
router.delete('/:id', pabellonController.remove);

export default router;