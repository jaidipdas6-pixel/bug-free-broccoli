const express = require('express');
const router = express.Router();

// In-memory orders storage (replace with database in production)
let orders = [];
let orderIdCounter = 1;

// Get all orders (admin only)
router.get('/', (req, res) => {
  res.json(orders);
});

// Create new order
router.post('/', (req, res) => {
  const { items, customerInfo, total, packaging, delivery, paymentMethod, specialInstructions } = req.body;

  const now = new Date();
  const newOrder = {
    id: orderIdCounter++,
    items,
    customerInfo,
    total,
    packaging,
    delivery,
    paymentMethod,
    specialInstructions,
    status: 'purchase',
    purchaseDate: now,
    transferDate: null,
    dispatchDate: null,
    createdAt: now,
    updatedAt: now,
  };

  orders.push(newOrder);
  res.status(201).json(newOrder);
});

// Get order by ID
router.get('/:id', (req, res) => {
  const order = orders.find(o => o.id === parseInt(req.params.id));
  if (!order) return res.status(404).json({ message: 'Order not found' });
  res.json(order);
});

// Update order status and timeline
router.put('/:id/status', (req, res) => {
  const order = orders.find(o => o.id === parseInt(req.params.id));
  if (!order) return res.status(404).json({ message: 'Order not found' });

  const { status } = req.body;
  const now = new Date();

  order.status = status;
  order.updatedAt = now;

  if (status === 'transfer') {
    order.transferDate = now;
  }
  if (status === 'dispatch') {
    order.dispatchDate = now;
  }

  res.json(order);
});

module.exports = router;