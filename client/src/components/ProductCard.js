import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './ProductCard.css';

const ProductCard = ({ product }) => {
  const { addToCart, loading } = useCart();

  const handleAddToCart = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    const success = await addToCart(product.id, 1);
    if (success) {
      // You could add a toast notification here
      console.log(`Added ${product.name} to cart`);
    }
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(price);
  };

  return (
    <div className="product-card">
      <Link to={`/product/${product.id}`} className="product-link">
        <div className="product-image">
          <img 
            src={product.image} 
            alt={product.name}
            onError={(e) => {
              e.target.src = '/images/placeholder.jpg';
            }}
          />
          {product.featured && <span className="featured-badge">Featured</span>}
          {product.stock <= 5 && product.stock > 0 && (
            <span className="low-stock-badge">Only {product.stock} left!</span>
          )}
          {product.stock === 0 && <span className="out-of-stock-badge">Out of Stock</span>}
        </div>
        
        <div className="product-info">
          <h3 className="product-name">{product.name}</h3>
          <p className="product-category">{product.category}</p>
          <p className="product-description">
            {product.description.length > 100 
              ? `${product.description.substring(0, 100)}...` 
              : product.description
            }
          </p>
          
          <div className="product-footer">
            <div className="product-price">
              <span className="price">{formatPrice(product.price)}</span>
            </div>
            
            <button 
              className={`add-to-cart-btn ${product.stock === 0 ? 'disabled' : ''}`}
              onClick={handleAddToCart}
              disabled={product.stock === 0 || loading}
            >
              {loading ? '⏳' : product.stock === 0 ? 'Out of Stock' : '🛒 Add to Cart'}
            </button>
          </div>
        </div>
      </Link>
    </div>
  );
};

export default ProductCard;