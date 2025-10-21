# 🛰️ Platformatory - Satellite Communication E-Commerce Platform

A full-stack e-commerce platform specializing in satellite communication devices, built with modern technologies and containerized deployment.

## 🚀 Features

### 🛒 **E-Commerce Core**
- **Product Catalog** - Browse satellite communication devices (Iridium terminals, hotspots, etc.)
- **Shopping Cart** - Add/remove items with real-time synchronization
- **Product Details** - Detailed product information with image galleries
- **Search & Filtering** - Find products by name, type, and specifications

### 🔐 **Authentication & Security**
- **Auth0 Integration** - Secure authentication with JWT tokens
- **Protected Routes** - Authentication-required features
- **API Security** - JWT-based API authentication

### 💳 **Payment Processing**
- **Stripe Integration** - Secure payment processing
- **Checkout Flow** - Complete order processing
- **Order Management** - Track order status and history

### 🏗️ **Technical Features**
- **Docker Containerization** - Production-ready deployment
- **Database Management** - Prisma ORM with PostgreSQL
- **API Documentation** - Comprehensive API endpoints
- **Responsive Design** - Mobile-first UI/UX

## 🏗️ Architecture

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Frontend      │    │   Backend       │    │   Database      │
│   (React + TS)  │◄──►│   (Node + TS)   │◄──►│   (PostgreSQL)   │
│   Port: 5173    │    │   Port: 3000    │    │   Port: 5432    │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

## 🛠️ Tech Stack

### **Frontend**
- **React 19** - Modern React with latest features
- **TypeScript** - Type-safe development
- **Vite** - Fast build tool and dev server
- **Auth0 React SDK** - Authentication
- **React Router** - Client-side routing

### **Backend**
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **TypeScript** - Type-safe development
- **Prisma** - Database ORM
- **JWT** - Authentication tokens
- **Stripe** - Payment processing

### **Database**
- **PostgreSQL** - Primary database
- **Prisma Accelerate** - Database connection pooling

### **DevOps**
- **Docker** - Containerization
- **Docker Compose** - Multi-container orchestration
- **Nginx** - Frontend web server

## 🚀 Quick Start

### **Prerequisites**
- [Docker](https://docs.docker.com/get-docker/) and [Docker Compose](https://docs.docker.com/compose/install/)
- [Git](https://git-scm.com/downloads)

### **1. Clone the Repository**
```bash
git clone https://github.com/yourusername/platformatory.git
cd platformatory
```

### **2. Start the Application**
```bash
# Start all services with Docker Compose
docker compose up --build

# Or run in detached mode
docker compose up --build -d
```

### **3. Access the Application**
- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:3000
- **Database**: localhost:5432

## 📋 Services

| Service | Port | Description |
|---------|------|-------------|
| **Frontend** | 5173 | React application with Nginx |
| **Backend** | 3000 | Node.js API server |
| **Database** | 5432 | PostgreSQL database |

## 🔧 Development Setup

### **Local Development (Without Docker)**

#### **Backend Setup**
```bash
cd backend
npm install
npm run dev
```

#### **Frontend Setup**
```bash
cd client
npm install
npm run dev
```

### **Database Setup**
```bash
# Navigate to backend directory
cd backend

# Run database migrations
npx prisma migrate deploy

# Seed the database with sample data
npm run db:seed

# Open Prisma Studio (optional)
npm run db:studio
```

## 🔐 Environment Configuration

### **Backend Environment Variables**
Create a `.env` file in the root directory:
```env
# Database
DATABASE_URL="postgres://postgres:postgres@localhost:5432/ecommerce"

# Server
PORT=3000
NODE_ENV=development

# Auth0 (if using Auth0)
AUTH0_DOMAIN=your-auth0-domain
AUTH0_CLIENT_ID=your-auth0-client-id
AUTH0_CLIENT_SECRET=your-auth0-client-secret

# Stripe (for payments)
STRIPE_SECRET_KEY=your-stripe-secret-key
STRIPE_PUBLISHABLE_KEY=your-stripe-publishable-key
```

### **Frontend Environment Variables**
Create a `.env` file in the `client` directory:
```env
# Auth0
VITE_AUTH0_DOMAIN=your-auth0-domain
VITE_AUTH0_CLIENT_ID=your-auth0-client-id
VITE_AUTH0_AUDIENCE=your-auth0-audience

# API
VITE_API_URL=http://localhost:3000
```

## 📡 API Endpoints

### **Products**
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get product by ID

### **Cart (Authenticated)**
- `GET /api/cart?userId=:id` - Get user's cart
- `POST /api/cart` - Add item to cart
- `PUT /api/cart/:id` - Update cart item
- `DELETE /api/cart/:id` - Remove cart item

### **Orders (Authenticated)**
- `GET /api/orders?userId=:id` - Get user's orders
- `POST /api/orders` - Create new order

### **Payments**
- `POST /api/payments/create-checkout-session` - Create Stripe checkout session

## 🗄️ Database Schema

### **Core Tables**
- **users** - User accounts and profiles
- **products** - Product catalog
- **cart** - Shopping carts
- **cart_items** - Cart items
- **orders** - Order history
- **order_items** - Order line items

### **Relationships**
- Users → Cart (1:1)
- Cart → Cart Items (1:many)
- Users → Orders (1:many)
- Orders → Order Items (1:many)
- Products → Cart Items (1:many)
- Products → Order Items (1:many)

## 🐳 Docker Commands

### **Development**
```bash
# Start all services
docker compose up

# Start in background
docker compose up -d

# Rebuild and start
docker compose up --build

# View logs
docker compose logs -f

# Stop services
docker compose down
```

### **Database Operations**
```bash
# Run migrations
docker compose exec backend npx prisma migrate deploy

# Seed database
docker compose exec backend npm run db:seed

# Open Prisma Studio
docker compose exec backend npx prisma studio
```

### **Debugging**
```bash
# Access backend container
docker compose exec backend sh

# Access database
docker compose exec postgres psql -U postgres -d ecommerce

# View container logs
docker compose logs backend
docker compose logs frontend
```

## 🧪 Testing

### **Backend Tests**
```bash
cd backend
npm test
```

### **Frontend Tests**
```bash
cd client
npm test
```

## 📦 Production Deployment

### **Environment Setup**
1. Set production environment variables
2. Configure Auth0 for production domain
3. Set up Stripe webhooks
4. Configure database connection

### **Docker Production**
```bash
# Build production images
docker compose -f docker-compose.prod.yml up --build

# Or use Docker Swarm/Kubernetes for orchestration
```

## 🔍 Troubleshooting

### **Common Issues**

#### **Port Already in Use**
```bash
# Kill processes on ports
lsof -ti:3000 | xargs kill -9
lsof -ti:5173 | xargs kill -9
lsof -ti:5432 | xargs kill -9
```

#### **Database Connection Issues**
```bash
# Reset database
docker compose down -v
docker compose up --build
```

#### **Prisma Client Issues**
```bash
# Regenerate Prisma client
docker compose exec backend npx prisma generate
```

### **Logs and Debugging**
```bash
# View all logs
docker compose logs

# View specific service logs
docker compose logs backend
docker compose logs frontend
docker compose logs postgres
```

## 📚 Additional Documentation

- [API Integration Guide](./API_INTEGRATION.md)
- [Auth0 Setup Guide](./AUTH0_SETUP_GUIDE.md)
- [Cart Backend Integration](./CART_BACKEND_INTEGRATION.md)
- [Cart API Integration](./CART_API_INTEGRATION.md)


## 🆘 Support

If you encounter any issues or have questions:

1. Check the [troubleshooting section](#-troubleshooting)
2. Review the [API documentation](./API_INTEGRATION.md)
3. Open an issue on GitHub
4. Contact the development team

---

**Built with ❤️ for satellite communication enthusiasts**
