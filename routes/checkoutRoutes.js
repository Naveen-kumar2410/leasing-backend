const express = require('express');
const router = express.Router();
const {
  createOrder,
  getOrderById,
  getAllOrders,
  updateOrderStatus,
  getOrdersByUser,
  getOrderStats
} = require('../controllers/checkoutController');

// @route   POST /api/checkout
// @desc    Create a new order
// @access  Public
router.post('/', createOrder);

// @route   GET /api/checkout
// @desc    Get all orders (with pagination)
// @access  Public
router.get('/', getAllOrders);

// @route   GET /api/checkout/stats/summary
// @desc    Get order statistics
// @access  Public
router.get('/stats/summary', getOrderStats);

// @route   GET /api/checkout/:orderId
// @desc    Get order by ID
// @access  Public
router.get('/:orderId', getOrderById);

// @route   PUT /api/checkout/:orderId/status
// @desc    Update order status
// @access  Public
router.put('/:orderId/status', updateOrderStatus);

// @route   GET /api/checkout/user/:userId
// @desc    Get orders by user ID
// @access  Public
router.get('/user/:userId', getOrdersByUser);

module.exports = router;