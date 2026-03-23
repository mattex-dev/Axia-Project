const Order = require('../models/Order');

// Create order
exports.createOrder = async (req, res) => {
    try {
        const { orderItems, totalPrice } = req.body;

        if (orderItems.length === 0) {
            return res.status(400).json({ msg: 'No order items' });
        }

        const order = new Order({
            user: req.user._id,
            orderItems,
            totalPrice
        });

        const createdOrder = await order.save();

        res.status(201).json(createdOrder);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Get logged-in user's orders
exports.getMyOrders = async (req, res) => {
    try {
        const orders = await Order.find({ user: req.user._id });
        res.json(orders);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Admin: Get all orders
exports.getAllOrders = async (req, res) => {
    try {
        const orders = await Order.find().populate('user', 'name email');
        res.json(orders);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Mark order as paid
exports.markAsPaid = async (req, res) => {
    try {
        const order = await Order.findById(req.params.id);

        if (!order) {
            return res.status(404).json({ msg: 'Order not found' });
        }

        order.isPaid = true;

        const updatedOrder = await order.save();

        res.json(updatedOrder);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};