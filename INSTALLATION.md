# OrderBot - Complete Installation & Setup Guide

## 🚀 Getting Started with OrderBot

OrderBot is a production-ready SaaS platform for restaurants to manage orders via WhatsApp. This guide covers both local development and production deployment.

---

## 📋 Prerequisites

### System Requirements
- **Node.js**: v18.0.0 or higher
- **npm**: v9.0.0 or higher (comes with Node.js)
- **PostgreSQL**: v14 or higher
- **Git**: For version control

### Verification
```bash
node --version    # Should be v18+
npm --version     # Should be v9+
psql --version    # Should be v14+
```

### For Docker Deployment
- **Docker**: v20.10+
- **Docker Compose**: v2.0+

---

## 🌍 Local Development Setup

### Step 1: Clone the Repository

```bash
cd ~/projects
git clone <repository-url>
cd OrderBot
```

### Step 2: Backend Setup

#### 2.1 Install Dependencies
```bash
cd backend
npm install
```

#### 2.2 Create Environment File
```bash
cp .env.example .env
```

#### 2.3 Configure Database

**Create PostgreSQL Database:**
```bash
# Using psql directly
psql -U postgres
CREATE DATABASE orderbot_db;
CREATE USER orderbot_user WITH PASSWORD 'orderbot_password';
ALTER ROLE orderbot_user SET client_encoding TO 'utf8';
ALTER ROLE orderbot_user SET default_transaction_isolation TO 'read committed';
ALTER ROLE orderbot_user SET default_transaction_deferrable TO on;
ALTER ROLE orderbot_user SET timezone TO 'UTC';
GRANT ALL PRIVILEGES ON DATABASE orderbot_db TO orderbot_user;
\q
```

Or using a GUI tool like pgAdmin.

#### 2.4 Update .env File

```env
DATABASE_URL="postgresql://orderbot_user:orderbot_password@localhost:5432/orderbot_db"
JWT_SECRET="your-super-secret-key-min-32-chars-recommended"
JWT_EXPIRY="7d"
WHATSAPP_API_TOKEN="your-whatsapp-api-token"
WHATSAPP_PHONE_ID="your-phone-id"
WHATSAPP_WEBHOOK_TOKEN="your-webhook-verification-token"
PORT=3000
NODE_ENV="development"
FRONTEND_URL="http://localhost:5173"
```

#### 2.5 Run Database Migrations

```bash
npx prisma migrate dev --name init
```

This will:
- Create all database tables
- Create Prisma client

#### 2.6 (Optional) Seed with Sample Data

```bash
npm run seed
```

This creates a sample restaurant with menu items.

#### 2.7 Start Backend Server

```bash
npm run dev
```

You should see:
```
🚀 Server is running on port 3000
📛 Environment: development
```

### Step 3: Frontend Setup

#### 3.1 Install Dependencies (in a new terminal)

```bash
cd frontend
npm install
```

#### 3.2 Start Development Server

```bash
npm run dev
```

You should see:
```
VITE v5.0.7 ready in XXX ms

➜  Local:   http://localhost:5173/
```

### Step 4: Test the Application

1. **Open Browser**: Navigate to http://localhost:5173
2. **Register**: Click "Register here" and create an account
3. **Login**: Use your credentials to login
4. **Setup Menu**: Add menu categories and items
5. **WhatsApp Integration**: View QR code and link

---

## 🐳 Docker Deployment

### Option 1: Using Docker Compose (Recommended)

#### 1.1 Install Docker
- Download from [docker.com](https://docker.com)
- Verify installation: `docker --version`

#### 1.2 Prepare Environment File

Create `.env` in the root directory:
```env
DATABASE_URL="postgresql://orderbot_user:orderbot_password@database:5432/orderbot_db"
JWT_SECRET="your-super-secret-key"
WHATSAPP_API_TOKEN="your-token"
WHATSAPP_PHONE_ID="your-phone-id"
WHATSAPP_WEBHOOK_TOKEN="your-webhook-token"
NODE_ENV="production"
FRONTEND_URL="http://localhost"
```

#### 1.3 Start All Services

```bash
docker-compose up -d
```

This starts:
- **PostgreSQL** (port 5432)
- **Backend** (port 3000)
- **Frontend** (port 80)

#### 1.4 Monitor Logs

```bash
# View all logs
docker-compose logs -f

# View specific service
docker-compose logs -f backend
docker-compose logs -f frontend
```

#### 1.5 Stop Services

```bash
docker-compose down

# Also remove volumes (careful!)
docker-compose down -v
```

### Option 2: Manual Docker Build

```bash
# Build image
docker build -t orderbot:latest .

# Run with environment variables
docker run -d \
  -p 3000:3000 \
  -e DATABASE_URL="postgresql://user:pass@db:5432/orderbot_db" \
  -e JWT_SECRET="your-secret" \
  --name orderbot \
  orderbot:latest

# View logs
docker logs -f orderbot
```

---

## ☁️ Production Deployment

### Hosting Recommendations

#### Frontend (React App)
- **Vercel** (Recommended - Free tier available)
- **Netlify**
- **AWS S3 + CloudFront**
- **DigitalOcean App Platform**

#### Backend (Node.js API)
- **Heroku** (Easy, but paid)
- **DigitalOcean** (Droplets or App Platform)
- **Railway.app**
- **AWS Elastic Beanstalk**
- **Render**

#### Database (PostgreSQL)
- **Neon** (Serverless PostgreSQL)
- **DigitalOcean Managed Database**
- **AWS RDS**
- **Supabase** (PostgreSQL + Auth)

### Deployment Steps

#### 1. Prepare Backend for Production

```bash
cd backend

# Install production dependencies only
npm install --production

# Build the app (if applicable)
npm run build

# Test production build locally
NODE_ENV=production npm start
```

#### 2. Deploy to Heroku (Example)

```bash
# Install Heroku CLI
npm install -g heroku

# Login
heroku login

# Create app
heroku create orderbot-api

# Set environment variables
heroku config:set DATABASE_URL="postgresql://..."
heroku config:set JWT_SECRET="your-secret"

# Deploy
git push heroku main
```

#### 3. Deploy Frontend to Vercel (Example)

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel --prod
```

#### 4. Setup Database

Use the cloud provider's PostgreSQL:

```bash
# Connect with psql
psql postgresql://user:pass@host:5432/db

# Run migrations on remote DB
DATABASE_URL="your-remote-db-url" npx prisma migrate deploy
```

---

## 🔐 Security Checklist

Before going to production:

- [ ] Change JWT_SECRET to a strong random string
- [ ] Configure HTTPS/SSL certificates
- [ ] Set secure CORS origins
- [ ] Enable HTTPS redirects
- [ ] Use environment variables for all secrets
- [ ] Implement rate limiting
- [ ] Set up database backups
- [ ] Enable database encryption
- [ ] Configure firewall rules
- [ ] Set up monitoring/alerting
- [ ] Enable API authentication headers
- [ ] Review CORS settings

---

## 🔧 Troubleshooting

### Backend Issues

#### "Cannot find module"
```bash
npm install
npm run dev
```

#### "Port 3000 is already in use"
```bash
# Kill process using port 3000
lsof -ti:3000 | xargs kill -9

# Or use different port
PORT=3001 npm run dev
```

#### "Database connection refused"
```
1. Check PostgreSQL is running: sudo systemctl status postgresql
2. Verify DATABASE_URL in .env
3. Test connection: psql $DATABASE_URL
```

#### "Prisma error"
```bash
# Regenerate Prisma client
npx prisma generate

# Run migrations
npx prisma migrate dev
```

### Frontend Issues

#### "Module not found"
```bash
npm install
npm start
```

#### "Port 5173 in use"
```bash
npm run dev -- --port 5174
```

#### "Vite dev server not starting"
```bash
# Clear cache
rm -rf node_modules .vite
npm install
npm run dev
```

### Docker Issues

#### "Connection refused"
```bash
# Wait for services to be ready
docker-compose logs -f

# Or increase startup wait time
```

#### "Permission denied on volumes"
```bash
# Fix volume permissions
docker-compose down
docker volume prune
docker-compose up -d
```

---

## 📚 File Structure

```
OrderBot/
├── backend/
│   ├── src/
│   │   ├── controllers/     # Request handlers
│   │   ├── services/        # Business logic
│   │   ├── routes/          # API routes
│   │   ├── middleware/      # Express middleware
│   │   ├── config/          # Configuration
│   │   ├── utils/           # Utilities
│   │   ├── whatsapp/        # WhatsApp integration
│   │   └── analytics/       # Analytics functions
│   ├── prisma/
│   │   ├── schema.prisma    # Database schema
│   │   └── seed.js          # Sample data
│   ├── server.js            # Entry point
│   ├── package.json
│   └── .env.example
│
├── frontend/
│   ├── src/
│   │   ├── components/      # React components
│   │   ├── pages/           # Page components
│   │   ├── layouts/         # Layouts
│   │   ├── hooks/           # Custom hooks
│   │   ├── api/             # API client
│   │   ├── context/         # Context providers
│   │   ├── utils/           # Utilities
│   │   ├── styles/          # Tailwind CSS
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
│
├── docker-compose.yml
├── Dockerfile
└── README.md
```

---

## 🧪 Testing the API

### Using cURL

```bash
# Register
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Pizza Palace",
    "email": "admin@pizza.com",
    "password": "Password123",
    "phone": "+1234567890",
    "address": "123 Main St"
  }'

# Login
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email": "admin@pizza.com", "password": "Password123"}'

# Get categories (use token from login response)
curl http://localhost:3000/api/menu/categories \
  -H "Authorization: Bearer YOUR_TOKEN"
```

### Using Postman
1. Import the API collection (if available)
2. Set base URL to `http://localhost:3000/api`
3. Add token to Authorization header after login

---

## 📖 Additional Resources

- [Express.js Documentation](https://expressjs.com)
- [Prisma Documentation](https://prisma.io/docs)
- [React Documentation](https://react.dev)
- [Vite Documentation](https://vitejs.dev)
- [PostgreSQL Documentation](https://postgresql.org/docs)
- [Docker Documentation](https://docker.com/docs)

---

## 🆘 Getting Help

1. Check common issues in Troubleshooting section
2. Review error messages carefully
3. Check server logs: `npm run dev --verbose`
4. Search existing issues on GitHub
5. Create new issue with:
   - Error message
   - Steps to reproduce
   - Environment details

---

## ✅ Next Steps

After setup, explore:

1. **Add Menu Items** - Create your restaurant menu
2. **Configure WhatsApp** - Activate WhatsApp integration
3. **View Dashboard** - Monitor orders and analytics
4. **Manage Customers** - Build customer relationships
5. **Deploy to Production** - Share with the world

---

**Happy ordering! 🍕📱**
