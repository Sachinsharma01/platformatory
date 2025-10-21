import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useCart } from '../contexts/CartContext';

const CheckoutDemo: React.FC = () => {
  const navigate = useNavigate();
  const { isAuthenticated, user } = useAuth();
  const { cartItems, addToCart, cartId } = useCart();

  const handleAddSampleItems = () => {
    // Add some sample items to cart for demo
    addToCart({
      productId: 1,
      name: 'Iridium 9555 Satellite Phone Standard Package',
      price: 1395.00,
      originalPrice: 1395.00,
      quantity: 1,
      imageUrl: '/placeholder-satellite-phone.jpg',
      options: {
        rollover: false,
        usaNumber: false,
        damageInsurance: false,
        activationFee: false,
        refundableDeposit: false,
      }
    });

    addToCart({
      productId: 2,
      name: 'Iridium 150 Minutes Plan',
      price: 99.95,
      quantity: 1,
      imageUrl: '/placeholder-sim.jpg',
      options: {
        rollover: true,
        usaNumber: true,
        damageInsurance: true,
        activationFee: true,
        refundableDeposit: false,
      }
    });
  };

  return (
    <div className="checkout-demo">
      <h2>Checkout Page Demo</h2>
      <p>This demo shows the checkout page functionality.</p>
      
      {!isAuthenticated ? (
        <div className="demo-auth-required">
          <p>Please log in first to access the checkout page.</p>
          <button onClick={() => navigate('/')} className="btn-primary">
            Go to Login
          </button>
        </div>
      ) : (
        <div className="demo-content">
          <p>Welcome, {user?.name}! You can now access the checkout page.</p>
          
          <div className="demo-actions">
            <button onClick={handleAddSampleItems} className="btn-secondary">
              Add Sample Items to Cart
            </button>
            <button 
              onClick={() => navigate('/checkout')} 
              className="btn-primary"
              disabled={cartItems.length === 0}
            >
              Go to Checkout ({cartItems.length} items)
            </button>
          </div>
          
          {cartItems.length > 0 && (
            <div className="cart-preview">
              <h3>Current Cart Items:</h3>
              {cartId && <p><strong>Cart ID:</strong> {cartId}</p>}
              <ul>
                {cartItems.map((item) => (
                  <li key={item.id}>
                    {item.name} - ${item.price.toFixed(2)} x {item.quantity}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default CheckoutDemo;
