import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import axios from 'axios';
import ProductCard from '../components/ProductCard';
import './ProductsPage.css';

const ProductsPage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [categories, setCategories] = useState([]);
  const [pagination, setPagination] = useState({});
  
  const [searchParams, setSearchParams] = useSearchParams();
  const currentCategory = searchParams.get('category') || '';
  const currentSearch = searchParams.get('search') || '';
  const currentPage = parseInt(searchParams.get('page')) || 1;
  const featured = searchParams.get('featured') === 'true';

  const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

  // Fetch products
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const params = new URLSearchParams();
        
        if (currentCategory) params.append('category', currentCategory);
        if (currentSearch) params.append('search', currentSearch);
        if (featured) params.append('featured', 'true');
        params.append('page', currentPage.toString());
        params.append('limit', '12');

        const response = await axios.get(`${API_BASE}/products?${params}`);
        setProducts(response.data.products);
        setPagination({
          currentPage: response.data.currentPage,
          totalPages: response.data.totalPages,
          totalProducts: response.data.totalProducts,
          hasNextPage: response.data.hasNextPage,
          hasPrevPage: response.data.hasPrevPage
        });
        setError(null);
      } catch (error) {
        console.error('Error fetching products:', error);
        setError('Failed to load products');
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [API_BASE, currentCategory, currentSearch, currentPage, featured]);

  // Fetch categories
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await axios.get(`${API_BASE}/products/categories/list`);
        setCategories(response.data);
      } catch (error) {
        console.error('Error fetching categories:', error);
      }
    };

    fetchCategories();
  }, [API_BASE]);

  const handleCategoryFilter = (category) => {
    const newParams = new URLSearchParams(searchParams);
    if (category) {
      newParams.set('category', category);
    } else {
      newParams.delete('category');
    }
    newParams.delete('page'); // Reset to page 1
    setSearchParams(newParams);
  };

  const handlePageChange = (page) => {
    const newParams = new URLSearchParams(searchParams);
    newParams.set('page', page.toString());
    setSearchParams(newParams);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const clearFilters = () => {
    setSearchParams({});
  };

  const getPageTitle = () => {
    if (featured) return 'Featured Products';
    if (currentSearch) return `Search Results for "${currentSearch}"`;
    if (currentCategory) return `${currentCategory} Products`;
    return 'All Products';
  };

  return (
    <div className="products-page">
      <div className="container">
        <div className="page-header">
          <h1>{getPageTitle()}</h1>
          {(currentCategory || currentSearch || featured) && (
            <button onClick={clearFilters} className="clear-filters-btn">
              Clear Filters
            </button>
          )}
        </div>

        <div className="products-content">
          <aside className="filters-sidebar">
            <div className="filter-section">
              <h3>Categories</h3>
              <ul className="category-filters">
                <li>
                  <button
                    className={!currentCategory ? 'active' : ''}
                    onClick={() => handleCategoryFilter('')}
                  >
                    All Categories
                  </button>
                </li>
                {categories.map(category => (
                  <li key={category}>
                    <button
                      className={currentCategory === category ? 'active' : ''}
                      onClick={() => handleCategoryFilter(category)}
                    >
                      {category}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="filter-section">
              <h3>Quick Filters</h3>
              <ul className="quick-filters">
                <li>
                  <button
                    className={featured ? 'active' : ''}
                    onClick={() => {
                      const newParams = new URLSearchParams(searchParams);
                      if (featured) {
                        newParams.delete('featured');
                      } else {
                        newParams.set('featured', 'true');
                      }
                      newParams.delete('page');
                      setSearchParams(newParams);
                    }}
                  >
                    ⭐ Featured Only
                  </button>
                </li>
              </ul>
            </div>
          </aside>

          <main className="products-main">
            {loading && (
              <div className="loading">
                <div className="spinner"></div>
                <p>Loading products...</p>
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
              <>
                <div className="products-header">
                  <p className="results-count">
                    {pagination.totalProducts} product{pagination.totalProducts !== 1 ? 's' : ''} found
                  </p>
                </div>

                {products.length === 0 ? (
                  <div className="no-products">
                    <p>No products found matching your criteria.</p>
                    <button onClick={clearFilters} className="btn btn-primary">
                      Show All Products
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="products-grid">
                      {products.map(product => (
                        <ProductCard key={product.id} product={product} />
                      ))}
                    </div>

                    {pagination.totalPages > 1 && (
                      <div className="pagination">
                        <button
                          onClick={() => handlePageChange(pagination.currentPage - 1)}
                          disabled={!pagination.hasPrevPage}
                          className="pagination-btn"
                        >
                          ← Previous
                        </button>
                        
                        <div className="page-numbers">
                          {Array.from({ length: pagination.totalPages }, (_, i) => i + 1).map(page => (
                            <button
                              key={page}
                              onClick={() => handlePageChange(page)}
                              className={`page-btn ${page === pagination.currentPage ? 'active' : ''}`}
                            >
                              {page}
                            </button>
                          ))}
                        </div>
                        
                        <button
                          onClick={() => handlePageChange(pagination.currentPage + 1)}
                          disabled={!pagination.hasNextPage}
                          className="pagination-btn"
                        >
                          Next →
                        </button>
                      </div>
                    )}
                  </>
                )}
              </>
            )}
          </main>
        </div>
      </div>
    </div>
  );
};

export default ProductsPage;