const express = require('express');
const fs = require('fs');
const path = require('path');
const Product = require('../models/Product');

const router = express.Router();

// Simple file-based order storage
const ordersPath = path.join(__dirname, '../data/orders.json');

// Helper function to load orders
const loadOrders = () => {
  try {
    if (fs.existsSync(ordersPath)) {
      const data = fs.readFileSync(ordersPath, 'utf8');
      return JSON.parse(data).orders || [];
    }
    return [];
  } catch (error) {
    console.error('Error loading orders:', error);
    return [];
  }
};

// Helper function to save orders
const saveOrders = (orders) => {
  try {
    const data = { orders };
    fs.writeFileSync(ordersPath, JSON.stringify(data, null, 2));
    return true;
  } catch (error) {
    console.error('Error saving orders:', error);
    return false;
  }
};

// POST /api/orders - Create new order
router.post('/', (req, res) => {
  try {
    const { 
      customerInfo, 
      shippingAddress, 
      billingAddress, 
      items, 
      paymentMethod,
      sessionId 
    } = req.body;
    
    // Validate required fields
    if (!customerInfo || !shippingAddress || !items || !items.length) {
      return res.status(400).json({ error: 'Missing required order information' });
    }
    
    // Validate and calculate order totals
    let subtotal = 0;
    const orderItems = [];
    
    for (const item of items) {
      const product = Product.getProductById(item.productId);
      if (!product) {
        return res.status(400).json({ error: `Product ${item.productId} not found` });
      }
      
      if (product.stock < item.quantity) {
        return res.status(400).json({ 
          error: `Not enough stock for ${product.name}. Available: ${product.stock}` 
        });
      }
      
      const itemTotal = product.price * item.quantity;
      subtotal += itemTotal;
      
      orderItems.push({
        productId: product.id,
        name: product.name,
        price: product.price,
        quantity: item.quantity,
        total: itemTotal
      });
    }
    
    // Calculate taxes and shipping
    const tax = subtotal * 0.08;
    const shipping = subtotal > 50 ? 0 : 9.99;
    const total = subtotal + tax + shipping;
    
    // Create order
    const orders = loadOrders();
    const orderId = `ORDER-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    
    const newOrder = {
      id: orderId,
      orderNumber: orders.length + 1,
      status: 'pending',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      customerInfo,
      shippingAddress,
      billingAddress: billingAddress || shippingAddress,
      items: orderItems,
      summary: {
        subtotal: Math.round(subtotal * 100) / 100,
        tax: Math.round(tax * 100) / 100,
        shipping: Math.round(shipping * 100) / 100,
        total: Math.round(total * 100) / 100
      },
      paymentMethod: paymentMethod || 'pending',
      paymentStatus: 'pending'
    };
    
    orders.push(newOrder);
    
    // Update product stock
    for (const item of items) {
      Product.updateStock(item.productId, -item.quantity);
    }
    
    // Save orders
    if (!saveOrders(orders)) {
      return res.status(500).json({ error: 'Failed to save order' });
    }
    
    res.status(201).json({
      message: 'Order created successfully',
      order: newOrder
    });
    
  } catch (error) {
    console.error('Error creating order:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// GET /api/orders/:id - Get order by ID
router.get('/:id', (req, res) => {
  try {
    const orders = loadOrders();
    const order = orders.find(o => o.id === req.params.id);
    
    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }
    
    res.json(order);
  } catch (error) {
    console.error('Error fetching order:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// GET /api/orders - Get all orders (admin)
router.get('/', (req, res) => {
  try {
    const orders = loadOrders();
    
    // Simple filtering
    let filteredOrders = orders;
    
    if (req.query.status) {
      filteredOrders = orders.filter(order => order.status === req.query.status);
    }
    
    // Sort by creation date (newest first)
    filteredOrders.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    
    res.json({
      orders: filteredOrders,
      totalOrders: filteredOrders.length
    });
  } catch (error) {
    console.error('Error fetching orders:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// PUT /api/orders/:id/status - Update order status (admin)
router.put('/:id/status', (req, res) => {
  try {
    const { status } = req.body;
    
    if (!status) {
      return res.status(400).json({ error: 'Status is required' });
    }
    
    const validStatuses = ['pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled'];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ error: 'Invalid status' });
    }
    
    const orders = loadOrders();
    const orderIndex = orders.findIndex(o => o.id === req.params.id);
    
    if (orderIndex === -1) {
      return res.status(404).json({ error: 'Order not found' });
    }
    
    orders[orderIndex].status = status;
    orders[orderIndex].updatedAt = new Date().toISOString();
    
    if (!saveOrders(orders)) {
      return res.status(500).json({ error: 'Failed to update order' });
    }
    
    res.json({
      message: 'Order status updated successfully',
      order: orders[orderIndex]
    });
  } catch (error) {
    console.error('Error updating order status:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;