# E-Commerce Platform - Node.js/Express Implementation

A modern e-commerce application built with Node.js/Express backend and React frontend.

## 🏗️ Architecture

- **Backend**: Node.js with Express.js
- **Frontend**: React 18 with React Router
- **Database**: PostgreSQL 15
- **API Documentation**: Swagger/OpenAPI

## 📋 Prerequisites

- Node.js 18+ and npm
- PostgreSQL 15+ (or use Docker)
- Docker and Docker Compose (optional)

## 🚀 Quick Start with Docker

1. **Clone the repository** (if applicable)

2. **Navigate to the project directory**:
   ```bash
   cd ecommerce-nodejs
   ```

3. **Start all services**:
   ```bash
   docker-compose up --build
   ```

4. **Access the application**:
   - Frontend: http://localhost:3001
   - Backend API: http://localhost:8081
   - API Documentation: http://localhost:8081/api-docs

## 🛠️ Manual Setup

### Backend Setup

1. **Navigate to backend directory**:
   ```bash
   cd backend
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Create a `.env` file** (copy from `.env.example`):
   ```bash
   cp .env.example .env
   ```

4. **Ensure PostgreSQL is running** and create a database:
   ```sql
   CREATE DATABASE ecommerce_db;
   ```

5. **Update database credentials** in `.env` if needed.

6. **Start the server**:
   ```bash
   npm start
   # or for development with auto-reload:
   npm run dev
   ```

   The backend will start on http://localhost:8080

### Frontend Setup

1. **Navigate to frontend directory**:
   ```bash
   cd frontend
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm start
   ```

   The frontend will start on http://localhost:3000

## 📡 API Endpoints

### Products

- `GET /products` - Get all products
- `GET /products/{id}` - Get product by ID
- `POST /products` - Create a new product
- `PUT /products/{id}` - Update a product
- `DELETE /products/{id}` - Delete a product
- `GET /products/search?query={query}` - Search products

### API Documentation

Visit http://localhost:8080/api-docs (or http://localhost:8081/api-docs in Docker) for interactive API documentation.

## 🗄️ Database Schema

The `products` table includes:
- `id` (Primary Key, Serial)
- `name` (Required, VARCHAR)
- `description` (TEXT)
- `price` (Required, DECIMAL)
- `category` (Required, VARCHAR)
- `stock_quantity` (Required, INTEGER)
- `image_url` (VARCHAR)
- `created_at` (TIMESTAMP)
- `updated_at` (TIMESTAMP)

## 🎨 Features

- ✅ View all products
- ✅ Search and filter products
- ✅ View product details
- ✅ Admin panel for CRUD operations
- ✅ Responsive design
- ✅ Loading and error states
- ✅ API documentation with Swagger

## 🧪 Testing

### Backend Tests
```bash
cd backend
npm test
```

## 📦 Project Structure

```
ecommerce-nodejs/
├── backend/
│   ├── config/
│   │   └── database.js
│   ├── models/
│   │   └── Product.js
│   ├── routes/
│   │   └── productRoutes.js
│   ├── server.js
│   ├── package.json
│   └── Dockerfile
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── services/
│   │   └── App.js
│   └── package.json
└── docker-compose.yml
```

## 🔧 Configuration

### Backend Configuration

Create a `.env` file in the backend directory:
```
PORT=8080
DB_HOST=localhost
DB_PORT=5432
DB_NAME=ecommerce_db
DB_USER=postgres
DB_PASSWORD=postgres
```

### Frontend Configuration

Create a `.env` file in the frontend directory:
```
REACT_APP_API_URL=http://localhost:8080
```

## 📝 License

This project is created for educational purposes.

# ecommerce-nodejs
