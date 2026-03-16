import * as whatsappService from '../services/whatsappService.js';
import * as orderService from '../services/orderService.js';
import prisma from '../config/database.js';
import { config } from '../config/config.js';

export const handleWebhook = async (req, res, next) => {
  try {
    const body = req.body;
    
    // Verify webhook token for subscription confirmation
    const token = req.query['hub.verify_token'];
    const challenge = req.query['hub.challenge'];
    
    if (token === config.whatsapp.webhookToken && challenge) {
      return res.status(200).send(challenge);
    }
    
    // Process incoming message
    if (body.object === 'whatsapp_business_account') {
      const messages = body.entry?.[0]?.changes?.[0]?.value?.messages;
      
      if (messages && messages.length > 0) {
        const message = messages[0];
        const customerPhone = message.from;
        const customerName = body.entry?.[0]?.changes?.[0]?.value?.contacts?.[0]?.profile?.name;
        const messageText = message.text?.body || '';
        
        // Find restaurant by this phone number
        const restaurant = await prisma.restaurant.findFirst({
          where: { whatsappPhoneId: customerPhone },
        });
        
        if (!restaurant) {
          return res.status(200).json({ success: false, message: 'Restaurant not found' });
        }
        
        // Example: Simple bot logic
        if (messageText.toLowerCase().includes('menu')) {
          const menu = await whatsappService.getRestaurantWhatsAppLink(
            restaurant.phone,
            restaurant.name
          );
          
          await whatsappService.sendWhatsAppMessage(
            customerPhone,
            `🍽️ Welcome to ${restaurant.name}!\n\nCheck out our menu or place an order.`
          );
        } else if (messageText.toLowerCase().includes('order')) {
          await whatsappService.sendWhatsAppMessage(
            customerPhone,
            `📋 To place an order for ${restaurant.name}, please visit:\n${config.frontend.url}`
          );
        } else {
          // Default welcome message
          await whatsappService.sendWhatsAppMessage(
            customerPhone,
            `👋 Welcome to ${restaurant.name}!\n\n1️⃣ View Menu\n2️⃣ Place Order\n3️⃣ Track Order\n\nReply with a number to continue.`
          );
        }
      }
    }
    
    res.status(200).json({ success: true });
  } catch (error) {
    console.error('Webhook error:', error);
    next(error);
  }
};

export const getQRCode = async (req, res, next) => {
  try {
    const restaurantId = req.restaurantId;
    
    const restaurant = await prisma.restaurant.findUnique({
      where: { id: restaurantId },
    });
    
    if (!restaurant) {
      throw { status: 404, message: 'Restaurant not found' };
    }
    
    if (!restaurant.phone) {
      throw { status: 400, message: 'Restaurant phone number not set' };
    }
    
    const qrCode = await whatsappService.generateRestaurantQRCode(
      restaurantId,
      restaurant.name,
      restaurant.phone
    );
    
    res.json({ qrCode });
  } catch (error) {
    next(error);
  }
};

export const getWhatsAppLink = async (req, res, next) => {
  try {
    const restaurantId = req.restaurantId;
    
    const restaurant = await prisma.restaurant.findUnique({
      where: { id: restaurantId },
    });
    
    if (!restaurant) {
      throw { status: 404, message: 'Restaurant not found' };
    }
    
    if (!restaurant.phone) {
      throw { status: 400, message: 'Restaurant phone number not set' };
    }
    
    const link = whatsappService.getRestaurantWhatsAppLink(restaurant.phone, restaurant.name);
    
    res.json({ link });
  } catch (error) {
    next(error);
  }
};

export const activateWhatsApp = async (req, res, next) => {
  try {
    const restaurantId = req.restaurantId;
    const { phoneId } = req.body;
    
    const restaurant = await prisma.restaurant.update({
      where: { id: restaurantId },
      data: {
        whatsappPhoneId: phoneId,
        whatsappActive: true,
      },
    });
    
    res.json({ message: 'WhatsApp activated', restaurant });
  } catch (error) {
    next(error);
  }
};
