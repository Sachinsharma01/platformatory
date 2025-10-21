# API Integration Guide

This document outlines the complete API integration between the frontend and backend for the Platformatory e-commerce application.

## 🚀 Quick Start

### Backend Setup
```bash
cd backend
npm install
npm run db:seed  # Populate database with sample data
npm run dev      # Start backend server on port 3000
```

### Frontend Setup
```bash
cd client
npm install
npm run dev      # Start frontend on port 5173
```

## 📡 API Endpoints

### Products API
- **GET** `/api/products` - Get all products
  - Query params: `limit`, `offset`, `q` (search), `sortBy`, `sortOrder`
  - Example: `/api/products?limit=10&q=iridium&sortBy=price&sortOrder=asc`

- **GET** `/api/products/:id` - Get product by ID
  - Example: `/api/products/1`

### Cart API (Requires Authentication)
- **GET** `/api/cart?userId=1` - Get user's cart
- **POST** `/api/cart` - Add item to cart
- **PUT** `/api/cart/:id` - Update item quantity
- **DELETE** `/api/cart/:id` - Remove item from cart

### Authentication API
- **POST** `/api/auth/login` - User login
- **POST** `/api/auth/register` - User registration

## 🔧 Frontend Integration

### API Service Layer
Located in `client/src/services/api.ts`:
```typescript
import { productsAPI, cartAPI, authAPI } from './services/api';

// Get products
const products = await productsAPI.getProducts({ limit: 10 });

// Get product by ID
const product = await productsAPI.getProductById(1);

// Get user cart
const cart = await cartAPI.getCart(userId);
```

### Custom Hooks
Located in `client/src/hooks/`:

#### useProducts Hook
```typescript
import { useProducts } from '../hooks/useProducts';

const { products, loading, error } = useProducts({ limit: 10 });
```

#### useProduct Hook
```typescript
import { useProduct } from '../hooks/useProducts';

const { product, loading, error } = useProduct(productId);
```

#### useCart Hook
```typescript
import { useCart } from '../hooks/useCart';

const { cart, addItemToCart, removeItemFromCart } = useCart(userId);
```

## 🎯 Component Integration

### ProductsSection Component
- Fetches products from `/api/products`
- Displays loading and error states
- Transforms API data to match component props

### ProductDetailsPage Component
- Fetches individual product from `/api/products/:id`
- Handles product not found scenarios
- Transforms API data for display

### Cart System
- Local state management (ready for backend integration)
- Add/remove items functionality
- Real-time cart count updates

## 🔐 Authentication

### AuthContext
- User session management
- Login/logout functionality
- Persistent sessions with localStorage

### LoginButton Component
- Simple login interface
- Mock authentication for demo
- Easy to replace with real auth

## 📊 Data Flow

```
Backend Database → API Endpoints → Frontend Services → Custom Hooks → Components
```

### Example Flow:
1. User visits products page
2. `ProductsSection` calls `useProducts` hook
3. Hook calls `productsAPI.getProducts()`
4. API service makes HTTP request to `/api/products`
5. Backend queries database and returns products
6. Frontend displays products with loading/error states

## 🛠️ Development

### Testing API Endpoints
```bash
cd backend
node test-api.js
```

### Database Seeding
```bash
cd backend
npm run db:seed
```

### Environment Variables
Create `.env` file in backend directory:
```
DATABASE_URL="postgresql://username:password@localhost:5432/platformatory"
PORT=3000
```

## 🐛 Troubleshooting

### Common Issues:

1. **CORS Errors**
   - Backend has CORS enabled for all origins
   - Check if backend is running on port 3000

2. **API Connection Failed**
   - Ensure backend server is running: `npm run dev`
   - Check if database is connected
   - Verify API_BASE_URL in frontend services

3. **Database Connection**
   - Run database migrations
   - Seed the database with sample data
   - Check DATABASE_URL in .env file

4. **Authentication Issues**
   - Currently using mock authentication
   - Replace with real auth implementation
   - Ensure user ID is passed to cart operations

## 📝 Next Steps

1. **Real Authentication**: Replace mock auth with JWT tokens
2. **Cart Backend Integration**: Connect cart operations to backend
3. **Error Handling**: Implement global error boundary
4. **Loading States**: Add skeleton loaders
5. **Caching**: Implement API response caching
6. **Testing**: Add unit and integration tests

## 🔗 Related Files

- Backend Controllers: `backend/src/controllers/`
- API Routes: `backend/src/routes/`
- Frontend Services: `client/src/services/`
- Custom Hooks: `client/src/hooks/`
- Context Providers: `client/src/contexts/`
