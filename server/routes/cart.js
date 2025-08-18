const express = require('express');
const Product = require('../models/Product');

const router = express.Router();

// In a real application, you would use a database and user sessions
// For this demo, we'll use in-memory storage
const carts = new Map();

// Helper function to get or create cart
const getCart = (sessionId) => {
  if (!carts.has(sessionId)) {
    carts.set(sessionId, { items: [] });
  }
  return carts.get(sessionId);
};

// GET /api/cart/:sessionId - Get cart items
router.get('/:sessionId', (req, res) => {
  try {
    const cart = getCart(req.params.sessionId);
    
    // Enrich cart items with current product data
    const enrichedItems = cart.items.map(item => {
      const product = Product.getProductById(item.productId);
      if (!product) {
        return null; // Product no longer exists
      }
      
      return {
        ...item,
        product: {
          id: product.id,
          name: product.name,
          price: product.price,
          image: product.image,
          stock: product.stock
        }
      };
    }).filter(item => item !== null);
    
    // Calculate totals
    const subtotal = enrichedItems.reduce((sum, item) => 
      sum + (item.product.price * item.quantity), 0
    );
    
    const tax = subtotal * 0.08; // 8% tax
    const shipping = subtotal > 50 ? 0 : 9.99; // Free shipping over $50
    const total = subtotal + tax + shipping;
    
    res.json({
      items: enrichedItems,
      summary: {
        itemCount: enrichedItems.reduce((sum, item) => sum + item.quantity, 0),
        subtotal: Math.round(subtotal * 100) / 100,
        tax: Math.round(tax * 100) / 100,
        shipping: Math.round(shipping * 100) / 100,
        total: Math.round(total * 100) / 100
      }
    });
  } catch (error) {
    console.error('Error fetching cart:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// POST /api/cart/:sessionId/add - Add item to cart
router.post('/:sessionId/add', (req, res) => {
  try {
    const { productId, quantity = 1 } = req.body;
    
    if (!productId) {
      return res.status(400).json({ error: 'Product ID is required' });
    }
    
    // Check if product exists and is in stock
    const product = Product.getProductById(productId);
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }
    
    const cart = getCart(req.params.sessionId);
    const existingItemIndex = cart.items.findIndex(item => item.productId === productId);
    
    if (existingItemIndex >= 0) {
      // Update quantity of existing item
      const newQuantity = cart.items[existingItemIndex].quantity + parseInt(quantity);
      
      if (newQuantity > product.stock) {
        return res.status(400).json({ error: 'Not enough stock available' });
      }
      
      cart.items[existingItemIndex].quantity = newQuantity;
      cart.items[existingItemIndex].updatedAt = new Date().toISOString();
    } else {
      // Add new item
      if (parseInt(quantity) > product.stock) {
        return res.status(400).json({ error: 'Not enough stock available' });
      }
      
      cart.items.push({
        productId,
        quantity: parseInt(quantity),
        addedAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      });
    }
    
    res.json({ message: 'Item added to cart successfully' });
  } catch (error) {
    console.error('Error adding item to cart:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// PUT /api/cart/:sessionId/update - Update item quantity
router.put('/:sessionId/update', (req, res) => {
  try {
    const { productId, quantity } = req.body;
    
    if (!productId || quantity === undefined) {
      return res.status(400).json({ error: 'Product ID and quantity are required' });
    }
    
    const cart = getCart(req.params.sessionId);
    const itemIndex = cart.items.findIndex(item => item.productId === productId);
    
    if (itemIndex === -1) {
      return res.status(404).json({ error: 'Item not found in cart' });
    }
    
    // Check stock if increasing quantity
    const product = Product.getProductById(productId);
    if (parseInt(quantity) > product.stock) {
      return res.status(400).json({ error: 'Not enough stock available' });
    }
    
    if (parseInt(quantity) <= 0) {
      // Remove item if quantity is 0 or negative
      cart.items.splice(itemIndex, 1);
    } else {
      cart.items[itemIndex].quantity = parseInt(quantity);
      cart.items[itemIndex].updatedAt = new Date().toISOString();
    }
    
    res.json({ message: 'Cart updated successfully' });
  } catch (error) {
    console.error('Error updating cart:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// DELETE /api/cart/:sessionId/remove/:productId - Remove item from cart
router.delete('/:sessionId/remove/:productId', (req, res) => {
  try {
    const cart = getCart(req.params.sessionId);
    const itemIndex = cart.items.findIndex(item => 
      item.productId === parseInt(req.params.productId)
    );
    
    if (itemIndex === -1) {
      return res.status(404).json({ error: 'Item not found in cart' });
    }
    
    cart.items.splice(itemIndex, 1);
    res.json({ message: 'Item removed from cart successfully' });
  } catch (error) {
    console.error('Error removing item from cart:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// DELETE /api/cart/:sessionId/clear - Clear entire cart
router.delete('/:sessionId/clear', (req, res) => {
  try {
    const cart = getCart(req.params.sessionId);
    cart.items = [];
    res.json({ message: 'Cart cleared successfully' });
  } catch (error) {
    console.error('Error clearing cart:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;