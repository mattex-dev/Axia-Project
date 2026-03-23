const express = require('express');
const router = express.Router();

const {
    createOrder,
    getMyOrders,
    getAllOrders,
    markAsPaid
} = require('../controllers/orderController');

const { protect, isAdmin } = require('./middleware/authMiddleware');

// Create order
router.post('/', protect, createOrder);

// Get logged-in user's orders
router.get('/my', protect, getMyOrders);

// Admin: get all orders
router.get('/', protect, isAdmin, getAllOrders);

// Mark as paid
router.put('/:id/pay', protect, markAsPaid);

module.exports = router;