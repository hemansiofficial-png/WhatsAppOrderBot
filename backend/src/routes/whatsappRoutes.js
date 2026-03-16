import express from 'express';
import * as whatsappController from '../controllers/whatsappController.js';
import { authMiddleware } from '../middleware/auth.js';

const router = express.Router();

// Webhook endpoint (no auth for incoming messages)
router.post('/webhook', whatsappController.handleWebhook);
router.get('/webhook', whatsappController.handleWebhook);

// Authenticated endpoints
router.get('/qrcode', authMiddleware, whatsappController.getQRCode);
router.get('/link', authMiddleware, whatsappController.getWhatsAppLink);
router.post('/activate', authMiddleware, whatsappController.activateWhatsApp);

export default router;
