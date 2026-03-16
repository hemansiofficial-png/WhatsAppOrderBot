# OrderBot - WhatsApp Restaurant Ordering Platform

A complete **SaaS platform** for restaurants to receive and manage orders through WhatsApp with a professional dashboard.

## 🎯 Features

### Customer-Facing (WhatsApp)
- 📱 **WhatsApp Ordering** - Browse menu and place orders via WhatsApp
- 🎟️ **QR Code Integration** - Shareable QR codes for easy access
- 📋 **Menu Display** - Beautiful menu showcase with categories and pricing
- 📊 **Order Tracking** - Real-time order status updates

### Restaurant Dashboard
- 🍽️ **Menu Management** - Add, edit, delete menu items and categories
- 📦 **Order Management** - Track incoming orders and update status
- 👥 **Customer Management** - View customer profiles and order history
- 📈 **Analytics & Reports** - Sales tracking, revenue trends, top items
- ⚙️ **Restaurant Settings** - Profile, plan management, security

## 🏗️ Tech Stack

### Backend
- Node.js + Express.js
- PostgreSQL + Prisma ORM
- JWT Authentication
- WhatsApp Business API

### Frontend
- React 18 (Vite)
- TailwindCSS
- React Query
- Recharts (Analytics)

## 🚀 Quick Start

### Backend
```bash
cd backend
npm install
cp .env.example .env
npx prisma migrate dev
npm run dev
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

Frontend: http://localhost:5173
Backend: http://localhost:3000

## 📦 Docker

```bash
docker-compose up -d
```

## 📊 Database Schema

**restaurants**, **menu_categories**, **menu_items**, **orders**, **order_items**, **customers**, **daily_analytics**

## 🔌 API Endpoints

- `POST /api/auth/register` - Register restaurant
- `POST /api/auth/login` - Login
- `GET /api/menu/categories` - Menu management
- `POST /api/orders` - Create order
- `GET /api/analytics/dashboard` - Dashboard stats

See README for full endpoint list.

## 🔐 Production Ready

- Multi-tenant architecture
- JWT authentication
- Environment-based config
- Docker containerization
- Database migrations
- Error handling
- CORS security

## 📄 License

MIT License
