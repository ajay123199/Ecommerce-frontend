// src/Pages/Cart.jsx
import React from 'react';
import { useCart } from '../Context/CartContext';
import './CSS/Cart.css';

const Cart = () => {
  const {
    cartItems,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
    clearCart,
    getCartTotal
  } = useCart();

  if (cartItems.length === 0) {
    return (
      <div className="cart-container">
        <div className="cart-empty">
          <h2>Your Cart is Empty</h2>
          <p>Add some products to your cart to see them here.</p>
          <button className="continue-shopping-btn">
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-container">
      <div className="cart-header">
        <h1>Shopping Cart ({cartItems.length} items)</h1>
        <button className="clear-cart-btn" onClick={clearCart}>
          Clear Cart
        </button>
      </div>

      <div className="cart-content">
        <div className="cart-items">
          {cartItems.map((item) => (
            <div key={item.id} className="cart-item">
              <div className="item-image">
                <img src={item.image} alt={item.name} />
              </div>
              
              <div className="item-details">
                <h3>{item.name}</h3>
                <p className="item-category">{item.category}</p>
                <p className="item-price">${item.price}</p>
              </div>

              <div className="quantity-controls">
                <button 
                  className="quantity-btn decrease"
                  onClick={() => decreaseQuantity(item.id)}
                  disabled={item.quantity <= 1}
                >
                  -
                </button>
                <span className="quantity">{item.quantity}</span>
                <button 
                  className="quantity-btn increase"
                  onClick={() => increaseQuantity(item.id)}
                >
                  +
                </button>
              </div>

              <div className="item-total">
                <p>${(item.price * item.quantity).toFixed(2)}</p>
              </div>

              <button 
                className="remove-btn"
                onClick={() => removeFromCart(item.id)}
              >
                Remove
              </button>
            </div>
          ))}
        </div>

        <div className="cart-summary">
          <div className="summary-content">
            <h2>Order Summary</h2>
            
            <div className="summary-details">
              <div className="summary-line">
                <span>Items ({cartItems.reduce((total, item) => total + item.quantity, 0)}):</span>
                <span>${getCartTotal().toFixed(2)}</span>
              </div>
              
              <div className="summary-line">
                <span>Shipping:</span>
                <span>Free</span>
              </div>
              
              <div className="summary-line">
                <span>Tax:</span>
                <span>${(getCartTotal() * 0.1).toFixed(2)}</span>
              </div>
              
              <div className="summary-line total">
                <span>Total:</span>
                <span>${(getCartTotal() * 1.1).toFixed(2)}</span>
              </div>
            </div>

            <button className="checkout-btn">
              Proceed to Checkout
            </button>
            
            <button className="continue-shopping-btn">
              Continue Shopping
            </button>
          </div>
        </div>
      </div>

      {/* Additional Actions */}
      <div className="cart-actions">
        <div className="promo-code">
          <input 
            type="text" 
            placeholder="Enter promo code"
            className="promo-input"
          />
          <button className="apply-promo-btn">Apply</button>
        </div>
      </div>
    </div>
  );
};

export default Cart;