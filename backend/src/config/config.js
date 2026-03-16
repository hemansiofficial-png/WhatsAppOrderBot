import dotenv from 'dotenv';

dotenv.config();

export const config = {
  port: process.env.PORT || 3000,
  nodeEnv: process.env.NODE_ENV || 'development',
  
  jwt: {
    secret: process.env.JWT_SECRET || 'your-secret-key',
    expiry: process.env.JWT_EXPIRY || '7d',
  },
  
  whatsapp: {
    apiToken: process.env.WHATSAPP_API_TOKEN,
    phoneId: process.env.WHATSAPP_PHONE_ID,
    webhookToken: process.env.WHATSAPP_WEBHOOK_TOKEN,
    businessAccountId: process.env.WHATSAPP_BUSINESS_ACCOUNT_ID,
  },
  
  frontend: {
    url: process.env.FRONTEND_URL || 'http://localhost:5173',
  },
  
  database: {
    url: process.env.DATABASE_URL,
  },
};
