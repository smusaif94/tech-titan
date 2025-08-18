const fs = require('fs');
const path = require('path');

const dataPath = path.join(__dirname, '../data/products.json');

class Product {
  constructor() {
    this.loadProducts();
  }

  loadProducts() {
    try {
      const data = fs.readFileSync(dataPath, 'utf8');
      this.products = JSON.parse(data).products;
    } catch (error) {
      console.error('Error loading products:', error);
      this.products = [];
    }
  }

  saveProducts() {
    try {
      const data = { products: this.products };
      fs.writeFileSync(dataPath, JSON.stringify(data, null, 2));
      return true;
    } catch (error) {
      console.error('Error saving products:', error);
      return false;
    }
  }

  getAllProducts() {
    return this.products;
  }

  getProductById(id) {
    return this.products.find(product => product.id === parseInt(id));
  }

  getProductsByCategory(category) {
    return this.products.filter(product => 
      product.category.toLowerCase() === category.toLowerCase()
    );
  }

  getFeaturedProducts() {
    return this.products.filter(product => product.featured);
  }

  searchProducts(query) {
    const searchTerm = query.toLowerCase();
    return this.products.filter(product =>
      product.name.toLowerCase().includes(searchTerm) ||
      product.description.toLowerCase().includes(searchTerm) ||
      product.category.toLowerCase().includes(searchTerm)
    );
  }

  addProduct(productData) {
    const newId = Math.max(...this.products.map(p => p.id), 0) + 1;
    const newProduct = {
      id: newId,
      ...productData,
      featured: productData.featured || false
    };
    
    this.products.push(newProduct);
    return this.saveProducts() ? newProduct : null;
  }

  updateProduct(id, productData) {
    const index = this.products.findIndex(product => product.id === parseInt(id));
    if (index === -1) return null;

    this.products[index] = { ...this.products[index], ...productData };
    return this.saveProducts() ? this.products[index] : null;
  }

  deleteProduct(id) {
    const index = this.products.findIndex(product => product.id === parseInt(id));
    if (index === -1) return false;

    this.products.splice(index, 1);
    return this.saveProducts();
  }

  updateStock(id, quantity) {
    const product = this.getProductById(id);
    if (!product) return false;

    product.stock = Math.max(0, product.stock + quantity);
    return this.saveProducts();
  }
}

module.exports = new Product();