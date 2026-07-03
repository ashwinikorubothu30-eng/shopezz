## 🎥 Project Demo Video

Watch the complete project demonstration here:

**Google Drive:**  
https://drive.google.com/drive/u/0/folders/1Uc7plS5UGsMJFpNltH06U-_dIzN0rYq_


# ShopEZ - MERN E-Commerce Application

ShopEZ is a MERN-based E-Commerce platform that enables users to browse products, manage carts, place orders, and allows administrators to manage products, users, and orders.

## Tech Stack

| Layer      | Technology                          |
|------------|-------------------------------------|
| Frontend   | HTML, CSS, JavaScript, React.js     |
| Backend    | Node.js, Express.js                 |
| Database   | MongoDB (via Mongoose)              |
| Auth       | JWT (JSON Web Tokens)               |

## Project Structure

```
shopez/
├── backend/
│   ├── config/
│   │   └── db.js                 # MongoDB connection
│   ├── controllers/
│   │   ├── authController.js     # User auth logic
│   │   ├── productController.js  # Product CRUD
│   │   ├── cartController.js     # Cart operations
│   │   └── orderController.js    # Orders & admin user mgmt
│   ├── middleware/
│   │   └── auth.js               # JWT protection & admin check
│   ├── models/
│   │   ├── User.js               # Users collection schema
│   │   ├── Product.js            # Products collection schema
│   │   ├── Cart.js               # Cart collection schema
│   │   └── Order.js              # Orders collection schema
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── productRoutes.js
│   │   ├── cartRoutes.js
│   │   └── orderRoutes.js
│   ├── .env.example
│   ├── package.json
│   ├── seed.js                   # Database seeder
│   └── server.js                 # Entry point
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/           # Reusable UI components
│   │   ├── context/              # Auth & Cart state
│   │   ├── pages/                # Route pages
│   │   ├── services/
│   │   │   └── api.js            # API client
│   │   ├── App.js
│   │   └── index.css
│   └── package.json
└── README.md
```

## Database Collections

### Users
- `name`, `email`, `password` (hashed), `phone`, `address`, `role` (user/admin)

### Products
- `name`, `description`, `price`, `category`, `image`, `stock`, `brand`, `rating`, `numReviews`

### Cart
- `user` (ref), `items[]` with `product` (ref) and `quantity`

### Orders
- `user` (ref), `orderItems[]`, `shippingAddress`, `paymentMethod`, pricing fields, `status`

## API Endpoints

### Auth (`/api/auth`)
| Method | Endpoint    | Access  | Description        |
|--------|-------------|---------|--------------------|
| POST   | /register   | Public  | Register user      |
| POST   | /login      | Public  | Login user         |
| GET    | /profile    | Private | Get profile        |
| PUT    | /profile    | Private | Update profile     |

### Products (`/api/products`)
| Method | Endpoint     | Access  | Description         |
|--------|--------------|---------|---------------------|
| GET    | /            | Public  | List products       |
| GET    | /categories  | Public  | Get categories      |
| GET    | /:id         | Public  | Get product by ID   |
| POST   | /            | Admin   | Create product      |
| PUT    | /:id         | Admin   | Update product      |
| DELETE | /:id         | Admin   | Delete product      |

### Cart (`/api/cart`)
| Method | Endpoint     | Access  | Description         |
|--------|--------------|---------|---------------------|
| GET    | /            | Private | Get user cart       |
| POST   | /            | Private | Add to cart         |
| PUT    | /:productId  | Private | Update quantity     |
| DELETE | /:productId  | Private | Remove item         |

### Orders (`/api/orders`)
| Method | Endpoint          | Access  | Description          |
|--------|-------------------|---------|----------------------|
| POST   | /                 | Private | Place order          |
| GET    | /myorders         | Private | Get order history    |
| GET    | /:id              | Private | Get order details    |
| GET    | /admin/all        | Admin   | Get all orders       |
| PUT    | /admin/:id        | Admin   | Update order status  |
| GET    | /admin/users      | Admin   | Get all users        |
| PUT    | /admin/users/:id  | Admin   | Update user role     |
| DELETE | /admin/users/:id  | Admin   | Delete user          |

## Prerequisites

- [Node.js](https://nodejs.org/) (v16 or higher)
- [MongoDB](https://www.mongodb.com/) (local installation or MongoDB Atlas)

## Setup Instructions

### 1. Clone and navigate to the project

```bash
cd shopez
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file (copy from `.env.example`):

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/shopez
JWT_SECRET=your_secret_key_here
```

Start MongoDB locally, then seed the database with sample data:

```bash
npm run seed
```

Start the backend server:

```bash
npm start
```

The API runs at `http://localhost:5000`.

### 3. Frontend Setup

Open a new terminal:

```bash
cd frontend
npm install
npm start
```

The app opens at `http://localhost:3000`.

## Demo Accounts

After running the seed script:

| Role  | Email              | Password  |
|-------|--------------------|-----------|
| Admin | admin@shopez.com   | admin123  |
| User  | user@shopez.com    | user123   |

## Frontend Pages

| Page             | Route              | Access   |
|------------------|--------------------|----------|
| Home             | /                  | Public   |
| Login            | /login             | Public   |
| Register         | /register          | Public   |
| Products         | /products          | Public   |
| Product Details  | /products/:id      | Public   |
| Cart             | /cart              | Private  |
| Orders           | /orders            | Private  |
| Profile          | /profile           | Private  |
| Admin Dashboard  | /admin             | Admin    |

## Features

- **User Module**: Registration, login, profile management with address
- **Product Module**: Browse, search, filter by category, sort by price/name
- **Shopping Cart**: Add, update quantity, remove items, total calculation
- **Order Module**: Checkout, order confirmation, order history
- **Admin Module**: Product CRUD, order status management, user management
- **Responsive UI**: Mobile-friendly design with CSS Grid and Flexbox
- **Form Validation**: Client-side and server-side validation

## Environment Variables

| Variable       | Description                    | Default                              |
|----------------|--------------------------------|--------------------------------------|
| PORT           | Backend server port            | 5000                                 |
| MONGODB_URI    | MongoDB connection string      | mongodb://127.0.0.1:27017/shopez     |
| JWT_SECRET     | Secret key for JWT tokens      | (required)                           |

## License

ISC
