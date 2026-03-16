import express from 'express';
import * as customerController from '../controllers/customerController.js';
import { authMiddleware } from '../middleware/auth.js';

const router = express.Router();

router.get('/', authMiddleware, customerController.getCustomers);
router.get('/top', authMiddleware, customerController.getTopCustomers);
router.get('/:id', authMiddleware, customerController.getCustomerById);
router.put('/:id', authMiddleware, customerController.updateCustomer);

export default router;
