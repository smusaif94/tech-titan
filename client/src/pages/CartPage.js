import React from 'react';
import { useCart } from '../context/CartContext';

const CartPage = () => {
  const { cart, loading, updateCartItem, removeFromCart, clearCart } = useCart();

  if (loading) {
    return (
      <div style={{ padding: '2rem', textAlign: 'center' }}>
        <div className="spinner"></div>
        <p>Loading cart...</p>
      </div>
    );
  }

  return (
    <div style={{ padding: '2rem', maxWidth: '800px', margin: '0 auto' }}>
      <h1>Shopping Cart</h1>
      
      {cart.items.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '3rem' }}>
          <p>Your cart is empty</p>
          <a href="/products" className="btn btn-primary">Continue Shopping</a>
        </div>
      ) : (
        <>
          <div className="cart-items">
            {cart.items.map(item => (
              <div key={item.productId} style={{ 
                display: 'flex', 
                alignItems: 'center', 
                padding: '1rem', 
                borderBottom: '1px solid #eee',
                gap: '1rem'
              }}>
                <img 
                  src={item.product.image} 
                  alt={item.product.name}
                  style={{ width: '80px', height: '80px', objectFit: 'cover' }}
                />
                <div style={{ flex: 1 }}>
                  <h3>{item.product.name}</h3>
                  <p>${item.product.price}</p>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <button onClick={() => updateCartItem(item.productId, item.quantity - 1)}>-</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => updateCartItem(item.productId, item.quantity + 1)}>+</button>
                </div>
                <button 
                  onClick={() => removeFromCart(item.productId)}
                  style={{ background: '#dc3545', color: 'white', border: 'none', padding: '0.5rem', borderRadius: '4px' }}
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
          
          <div style={{ marginTop: '2rem', padding: '1rem', background: '#f8f9fa', borderRadius: '8px' }}>
            <h3>Order Summary</h3>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
              <span>Subtotal:</span>
              <span>${cart.summary.subtotal}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
              <span>Tax:</span>
              <span>${cart.summary.tax}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
              <span>Shipping:</span>
              <span>${cart.summary.shipping}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 'bold', fontSize: '1.1rem', paddingTop: '0.5rem', borderTop: '1px solid #ddd' }}>
              <span>Total:</span>
              <span>${cart.summary.total}</span>
            </div>
            
            <div style={{ marginTop: '1rem', display: 'flex', gap: '1rem' }}>
              <button 
                onClick={clearCart}
                style={{ background: '#6c757d', color: 'white', border: 'none', padding: '0.8rem 1.5rem', borderRadius: '8px' }}
              >
                Clear Cart
              </button>
              <a 
                href="/checkout"
                style={{ 
                  background: '#28a745', 
                  color: 'white', 
                  textDecoration: 'none', 
                  padding: '0.8rem 1.5rem', 
                  borderRadius: '8px',
                  display: 'inline-block'
                }}
              >
                Proceed to Checkout
              </a>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default CartPage;