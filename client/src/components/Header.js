import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './Header.css';

const Header = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const { cart } = useCart();
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchTerm)}`);
      setSearchTerm('');
    }
  };

  return (
    <header className="header">
      <div className="header-container">
        <div className="header-top">
          <div className="logo">
            <Link to="/">
              <h1>🏆 Tech Titan</h1>
            </Link>
          </div>
          
          <div className="search-bar">
            <form onSubmit={handleSearch}>
              <input
                type="text"
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="search-input"
              />
              <button type="submit" className="search-button">
                🔍
              </button>
            </form>
          </div>
          
          <div className="header-actions">
            <Link to="/cart" className="cart-link">
              🛒 Cart ({cart.summary.itemCount || 0})
            </Link>
            <Link to="/admin" className="admin-link">
              ⚙️ Admin
            </Link>
          </div>
        </div>
        
        <nav className="main-nav">
          <ul className="nav-links">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/products">All Products</Link></li>
            <li><Link to="/products?category=Electronics">Electronics</Link></li>
            <li><Link to="/products?category=Audio">Audio</Link></li>
            <li><Link to="/products?category=Gaming">Gaming</Link></li>
            <li><Link to="/products?category=Mobile">Mobile</Link></li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;