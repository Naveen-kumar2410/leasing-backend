const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');
const fs = require('fs');
const connectDB = require('./config/db');
const landRoutes = require('./routes/landRoutes');
const checkoutRoutes = require('./routes/checkoutRoutes');

// Load environment variables
dotenv.config();

const app = express();

// Create uploads folder if it doesn't exist
const uploadsDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir);
  console.log('📁 Uploads folder created');
}

// Connect to MongoDB
connectDB();

// Middleware
app.use(cors({
  origin: 'http://localhost:5173', // Your frontend URL
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static files (uploaded images/documents)
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// API Routes
app.use('/api', landRoutes);
app.use('/api/checkout', checkoutRoutes);
app.use('/api/sprouters', require('./routes/sprouterRoutes')); // Add Sprouter routes

// Root route
app.get('/', (req, res) => {
  res.json({ 
    message: '🌾 AgriMart Backend API',
    version: '1.0.0',
    status: 'Running',
    endpoints: {
      // Sprouter endpoints
      createSprouter: 'POST /api/sprouters/profile',
      getSprouter: 'GET /api/sprouters/profile?phone=PHONE',
      updateSprouter: 'PUT /api/sprouters/profile?phone=PHONE',
      getAllSprouters: 'GET /api/sprouters/all',
      fileUpload: 'POST /api/sprouters/upload',
      
      // Land endpoints
      createLand: 'POST /api/lands',
      getAllLands: 'GET /api/lands',
      getLandById: 'GET /api/lands/:id',
      updateLand: 'PUT /api/lands/:id',
      deleteLand: 'DELETE /api/lands/:id',
      approveLand: 'PUT /api/lands/:id/approve',
      
      // Checkout endpoints
      createOrder: 'POST /api/checkout',
      getAllOrders: 'GET /api/checkout',
      getOrderById: 'GET /api/checkout/:orderId',
      updateOrderStatus: 'PUT /api/checkout/:orderId/status',
      getUserOrders: 'GET /api/checkout/user/:userId',
      getOrderStats: 'GET /api/checkout/stats/summary'
    }
  });
});

// Health check route
app.get('/api/health', (req, res) => {
  res.json({ 
    success: true, 
    message: 'Server is running', 
    timestamp: new Date().toISOString(),
    database: 'Connected',
    services: ['Land Leasing', 'E-commerce Checkout', 'Sprouter Registration']
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('❌ Error:', err.stack);
  res.status(500).json({
    success: false,
    message: err.message || 'Internal Server Error'
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found'
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`
╔═══════════════════════════════════════════╗
║  🌾 AgriMart Backend API                  ║
║  ✅ Server: http://localhost:${PORT}       ║
║  📊 Status: Running                       ║
║  🗄️  Database: MongoDB Connected          ║
║  🌱 Services: Land Leasing + E-commerce   ║
║  🌿 Sprouter Registration System          ║
║  🎯 Frontend: http://localhost:5173       ║
╚═══════════════════════════════════════════╝
  `);
});