const express = require('express');
const Product = require('../models/Product');

const router = express.Router();

// GET /api/products - Get all products with optional filters
router.get('/', (req, res) => {
  try {
    let products = Product.getAllProducts();
    
    // Filter by category
    if (req.query.category) {
      products = Product.getProductsByCategory(req.query.category);
    }
    
    // Filter featured products
    if (req.query.featured === 'true') {
      products = Product.getFeaturedProducts();
    }
    
    // Search products
    if (req.query.search) {
      products = Product.searchProducts(req.query.search);
    }
    
    // Pagination
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 12;
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    
    const paginatedProducts = products.slice(startIndex, endIndex);
    
    res.json({
      products: paginatedProducts,
      totalProducts: products.length,
      totalPages: Math.ceil(products.length / limit),
      currentPage: page,
      hasNextPage: endIndex < products.length,
      hasPrevPage: page > 1
    });
  } catch (error) {
    console.error('Error fetching products:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// GET /api/products/:id - Get single product
router.get('/:id', (req, res) => {
  try {
    const product = Product.getProductById(req.params.id);
    
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }
    
    res.json(product);
  } catch (error) {
    console.error('Error fetching product:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// POST /api/products - Add new product (admin)
router.post('/', (req, res) => {
  try {
    const { name, category, price, description, image, stock, specifications } = req.body;
    
    if (!name || !category || !price || !description) {
      return res.status(400).json({ error: 'Missing required fields' });
    }
    
    const newProduct = Product.addProduct({
      name,
      category,
      price: parseFloat(price),
      description,
      image: image || '/images/placeholder.jpg',
      stock: parseInt(stock) || 0,
      specifications: specifications || {}
    });
    
    if (!newProduct) {
      return res.status(500).json({ error: 'Failed to create product' });
    }
    
    res.status(201).json(newProduct);
  } catch (error) {
    console.error('Error creating product:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// PUT /api/products/:id - Update product (admin)
router.put('/:id', (req, res) => {
  try {
    const updatedProduct = Product.updateProduct(req.params.id, req.body);
    
    if (!updatedProduct) {
      return res.status(404).json({ error: 'Product not found' });
    }
    
    res.json(updatedProduct);
  } catch (error) {
    console.error('Error updating product:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// DELETE /api/products/:id - Delete product (admin)
router.delete('/:id', (req, res) => {
  try {
    const deleted = Product.deleteProduct(req.params.id);
    
    if (!deleted) {
      return res.status(404).json({ error: 'Product not found' });
    }
    
    res.json({ message: 'Product deleted successfully' });
  } catch (error) {
    console.error('Error deleting product:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// GET /api/products/categories - Get all categories
router.get('/categories/list', (req, res) => {
  try {
    const products = Product.getAllProducts();
    const categories = [...new Set(products.map(product => product.category))];
    res.json(categories);
  } catch (error) {
    console.error('Error fetching categories:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;