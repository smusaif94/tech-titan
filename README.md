# Tech Titan - Modern Ecommerce Platform

A full-stack ecommerce application built with Node.js/Express backend and React frontend. Features product catalog, shopping cart, and admin functionality.

![Tech Titan Homepage](homepage.png)

## 🚀 Features

### Customer Features
- **Product Catalog**: Browse products with search and category filtering
- **Shopping Cart**: Add, update, and remove products with real-time calculations
- **Responsive Design**: Mobile-friendly interface with modern styling
- **Category Filtering**: Filter products by Electronics, Audio, Gaming, Mobile, etc.
- **Search Functionality**: Search products by name, description, or category
- **Featured Products**: Highlighting of premium/featured items
- **Real-time Cart Updates**: Cart counter updates instantly

### Backend Features
- **RESTful API**: Clean API endpoints for products, cart, and orders
- **JSON Data Storage**: Simple file-based product and order storage
- **Session Management**: Cart persistence across page refreshes
- **Stock Management**: Track inventory levels and prevent overselling
- **Tax & Shipping Calculation**: Automatic calculation with business logic
- **CORS Support**: Configured for frontend-backend communication

## 🛠️ Tech Stack

### Frontend
- **React 18**: Modern React with hooks and context
- **React Router**: Client-side routing for SPA navigation
- **Axios**: HTTP client for API communication
- **CSS3**: Custom styling with flexbox and grid layouts
- **Responsive Design**: Mobile-first approach

### Backend
- **Node.js**: JavaScript runtime
- **Express**: Web framework for API routes
- **CORS**: Cross-origin resource sharing
- **JSON Files**: Simple data persistence
- **Nodemon**: Development auto-restart

## 📦 Installation & Setup

### Prerequisites
- Node.js 14+ and npm

### Quick Start

1. **Clone the repository**
```bash
git clone <repository-url>
cd tech-titan
```

2. **Install dependencies**
```bash
npm install
cd client && npm install
cd ..
```

3. **Start the development servers**
```bash
npm run dev
```

This starts both the backend server (port 5000) and React development server (port 3000).

### Individual Scripts

- `npm start` - Start production backend only
- `npm run dev` - Start both backend and frontend in development
- `npm run build` - Build React app for production
- `npm run install-deps` - Install all dependencies

## 🌐 API Endpoints

### Products
- `GET /api/products` - Get all products with optional filtering
- `GET /api/products/:id` - Get single product details
- `POST /api/products` - Add new product (admin)
- `PUT /api/products/:id` - Update product (admin)
- `DELETE /api/products/:id` - Delete product (admin)
- `GET /api/products/categories/list` - Get all categories

### Cart
- `GET /api/cart/:sessionId` - Get cart items
- `POST /api/cart/:sessionId/add` - Add item to cart
- `PUT /api/cart/:sessionId/update` - Update item quantity
- `DELETE /api/cart/:sessionId/remove/:productId` - Remove item
- `DELETE /api/cart/:sessionId/clear` - Clear cart

### Orders
- `POST /api/orders` - Create new order
- `GET /api/orders/:id` - Get order details
- `GET /api/orders` - Get all orders (admin)
- `PUT /api/orders/:id/status` - Update order status (admin)

## 📱 Screenshots

### Homepage
![Homepage](homepage.png)

### Products Catalog
![Products Page](products-page.png)

### Shopping Cart
![Cart Page](cart-page.png)

## 🏗️ Project Structure

```
tech-titan/
├── server/                 # Backend Express server
│   ├── index.js           # Main server file
│   ├── models/            # Data models
│   │   └── Product.js     # Product model with JSON storage
│   ├── routes/            # API routes
│   │   ├── products.js    # Product endpoints
│   │   ├── cart.js        # Cart endpoints
│   │   └── orders.js      # Order endpoints
│   └── data/              # JSON data files
│       └── products.json  # Product catalog
├── client/                # React frontend
│   ├── src/
│   │   ├── components/    # Reusable components
│   │   ├── pages/         # Page components
│   │   ├── context/       # React context for state
│   │   └── styles/        # CSS files
│   └── public/            # Static assets
├── package.json           # Root dependencies
└── README.md             # This file
```

## 🎨 Sample Data

The application comes with 6 sample products across different categories:

1. **Tech Titan Laptop Pro** - $1,299.99 (Electronics, Featured)
2. **Wireless Bluetooth Headphones** - $199.99 (Audio, Featured)  
3. **4K Ultra HD Monitor** - $399.99 (Electronics)
4. **Mechanical Gaming Keyboard** - $149.99 (Gaming)
5. **Smartphone Pro Max** - $999.99 (Mobile, Featured)
6. **Ergonomic Office Chair** - $299.99 (Furniture)

## 🔧 Configuration

### Environment Variables
Create a `.env` file in the root directory:
```
PORT=5000
NODE_ENV=development
```

### React Environment
Create `.env` in the client directory:
```
REACT_APP_API_URL=http://localhost:5000/api
```

## 🚀 Deployment

### Production Build
```bash
npm run build
npm start
```

The Express server will serve the built React app in production mode.

### File Structure for Production
- Static files served from `client/build/`
- API available at `/api/*` routes
- All other routes serve React app (SPA routing)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 🔮 Future Enhancements

- [ ] User authentication and accounts
- [ ] Payment gateway integration (Stripe/PayPal)
- [ ] Product reviews and ratings
- [ ] Wishlist functionality
- [ ] Advanced admin dashboard
- [ ] Email notifications
- [ ] Product recommendations
- [ ] Multi-language support
- [ ] Database integration (PostgreSQL/MongoDB)
- [ ] Image upload for products
- [ ] Inventory management system
- [ ] Order tracking and status updates

---

**Built with ❤️ by the Tech Titan Team**
