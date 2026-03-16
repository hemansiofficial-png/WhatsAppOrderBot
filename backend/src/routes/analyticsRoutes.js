import express from 'express';
import * as analyticsController from '../controllers/analyticsController.js';
import { authMiddleware } from '../middleware/auth.js';

const router = express.Router();

router.get('/daily', authMiddleware, analyticsController.getDailyAnalytics);
router.get('/top-items', authMiddleware, analyticsController.getTopSellingItems);
router.get('/revenue', authMiddleware, analyticsController.getRevenueStats);
router.get('/dashboard', authMiddleware, analyticsController.getDashboardStats);

export default router;
