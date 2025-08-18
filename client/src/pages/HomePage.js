import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import ProductCard from '../components/ProductCard';
import './HomePage.css';

const HomePage = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

  useEffect(() => {
    const fetchFeaturedProducts = async () => {
      try {
        setLoading(true);
        const response = await axios.get(`${API_BASE}/products?featured=true&limit=6`);
        setFeaturedProducts(response.data.products);
      } catch (error) {
        console.error('Error fetching featured products:', error);
        setError('Failed to load featured products');
      } finally {
        setLoading(false);
      }
    };

    fetchFeaturedProducts();
  }, [API_BASE]);

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>Welcome to Tech Titan</h1>
          <p>Discover the latest in cutting-edge technology and premium electronics</p>
          <div className="hero-buttons">
            <Link to="/products" className="btn btn-primary">Shop Now</Link>
            <Link to="/products?featured=true" className="btn btn-secondary">Featured Products</Link>
          </div>
        </div>
        <div className="hero-features">
          <div className="feature">
            <span className="feature-icon">🚚</span>
            <h3>Free Shipping</h3>
            <p>On orders over $50</p>
          </div>
          <div className="feature">
            <span className="feature-icon">🔒</span>
            <h3>Secure Payment</h3>
            <p>100% secure checkout</p>
          </div>
          <div className="feature">
            <span className="feature-icon">↩️</span>
            <h3>Easy Returns</h3>
            <p>30-day return policy</p>
          </div>
          <div className="feature">
            <span className="feature-icon">🎧</span>
            <h3>24/7 Support</h3>
            <p>Customer support</p>
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="featured-section">
        <div className="container">
          <div className="section-header">
            <h2>Featured Products</h2>
            <p>Handpicked premium products just for you</p>
          </div>

          {loading && (
            <div className="loading">
              <div className="spinner"></div>
              <p>Loading featured products...</p>
            </div>
          )}

          {error && (
            <div className="error">
              <p>{error}</p>
              <button onClick={() => window.location.reload()} className="btn btn-primary">
                Try Again
              </button>
            </div>
          )}

          {!loading && !error && (
            <div className="products-grid">
              {featuredProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}

          {!loading && !error && (
            <div className="section-footer">
              <Link to="/products" className="btn btn-outline">
                View All Products
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Categories Section */}
      <section className="categories-section">
        <div className="container">
          <h2>Shop by Category</h2>
          <div className="categories-grid">
            <Link to="/products?category=Electronics" className="category-card">
              <div className="category-icon">💻</div>
              <h3>Electronics</h3>
              <p>Laptops, Monitors & More</p>
            </Link>
            <Link to="/products?category=Audio" className="category-card">
              <div className="category-icon">🎵</div>
              <h3>Audio</h3>
              <p>Headphones & Speakers</p>
            </Link>
            <Link to="/products?category=Gaming" className="category-card">
              <div className="category-icon">🎮</div>
              <h3>Gaming</h3>
              <p>Keyboards & Accessories</p>
            </Link>
            <Link to="/products?category=Mobile" className="category-card">
              <div className="category-icon">📱</div>
              <h3>Mobile</h3>
              <p>Smartphones & Tablets</p>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;