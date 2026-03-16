import axios from 'axios';
import { config } from '../config/config.js';
import { generateWhatsAppQRCode, generateWhatsAppLink } from '../utils/qrcode.js';

const WHATSAPP_API_URL = 'https://graph.instagram.com/v18.0';

// Format menu for WhatsApp display
export const formatMenuForWhatsApp = (categories) => {
  let message = '*🍽️ Menu*\n\n';
  
  categories.forEach((category, index) => {
    message += `*${category.name}*\n`;
    category.menuItems.forEach((item, itemIndex) => {
      message += `${itemIndex + 1}. ${item.name} - $${item.price}\n`;
      if (item.description) {
        message += `   ℹ️ ${item.description}\n`;
      }
    });
    message += '\n';
  });
  
  return message;
};

// Send message via WhatsApp
export const sendWhatsAppMessage = async (phoneNumber, message) => {
  if (!config.whatsapp.apiToken || !config.whatsapp.phoneId) {
    console.error('WhatsApp credentials not configured');
    return null;
  }
  
  try {
    const response = await axios.post(
      `${WHATSAPP_API_URL}/${config.whatsapp.phoneId}/messages`,
      {
        messaging_product: 'whatsapp',
        recipient_type: 'individual',
        to: phoneNumber,
        type: 'text',
        text: {
          body: message,
        },
      },
      {
        headers: {
          Authorization: `Bearer ${config.whatsapp.apiToken}`,
          'Content-Type': 'application/json',
        },
      }
    );
    
    return response.data;
  } catch (error) {
    console.error('Error sending WhatsApp message:', error.response?.data || error.message);
    return null;
  }
};

// Parse incoming WhatsApp message
export const parseWhatsAppMessage = (messageData) => {
  const messages = messageData.entry[0].changes[0].value.messages;
  const contacts = messageData.entry[0].changes[0].value.contacts;
  
  if (!messages || messages.length === 0) {
    return null;
  }
  
  const message = messages[0];
  const contact = contacts[0];
  
  return {
    messageId: message.id,
    phoneNumber: message.from,
    customerName: contact.profile.name,
    messageText: message.text?.body || '',
    timestamp: message.timestamp,
    type: message.type,
  };
};

// Generate WhatsApp QR code for restaurant
export const generateRestaurantQRCode = async (restaurantId, restaurantName, phoneNumber) => {
  try {
    const qrCode = await generateWhatsAppQRCode(phoneNumber, restaurantName);
    return qrCode;
  } catch (error) {
    console.error('Error generating QR code:', error);
    throw error;
  }
};

// Get WhatsApp link for restaurant
export const getRestaurantWhatsAppLink = (phoneNumber, restaurantName) => {
  return generateWhatsAppLink(phoneNumber, restaurantName);
};

// Verify webhook token
export const verifyWebhookToken = (token) => {
  return token === config.whatsapp.webhookToken;
};
