import express from 'express';
import * as menuController from '../controllers/menuController.js';
import { authMiddleware } from '../middleware/auth.js';

const router = express.Router();

// Categories
router.post('/categories', authMiddleware, menuController.createCategory);
router.get('/categories', authMiddleware, menuController.getCategories);
router.put('/categories/:id', authMiddleware, menuController.updateCategory);
router.delete('/categories/:id', authMiddleware, menuController.deleteCategory);

// Menu Items
router.post('/items', authMiddleware, menuController.createMenuItem);
router.get('/items', authMiddleware, menuController.getMenuItems);
router.get('/full', authMiddleware, menuController.getFullMenu);
router.put('/items/:id', authMiddleware, menuController.updateMenuItem);
router.delete('/items/:id', authMiddleware, menuController.deleteMenuItem);
router.patch('/items/:id/toggle', authMiddleware, menuController.toggleAvailability);

export default router;
