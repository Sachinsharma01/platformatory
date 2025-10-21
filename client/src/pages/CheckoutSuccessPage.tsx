import React from 'react';
import { useNavigate } from 'react-router-dom';
import './CheckoutSuccessPage.css';

const CheckoutSuccessPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="checkout-success">
      <div className="success-container">
        <div className="success-icon">
          <span>✓</span>
        </div>
        <h1>Order Confirmed!</h1>
        <p className="success-message">
          Thank you for your purchase. Your order has been successfully processed.
        </p>
        <div className="order-details">
          <h3>What happens next?</h3>
          <ul>
            <li>You will receive an email confirmation shortly</li>
            <li>Your order will be processed within 1-2 business days</li>
            <li>You will receive tracking information once your order ships</li>
            <li>Estimated delivery: 3-5 business days</li>
          </ul>
        </div>
        <div className="success-actions">
          <button 
            className="btn-primary"
            onClick={() => navigate('/')}
          >
            Continue Shopping
          </button>
          <button 
            className="btn-secondary"
            onClick={() => navigate('/orders')}
          >
            View Order History
          </button>
        </div>
        <div className="contact-support">
          <p>Need help? Contact our support team:</p>
          <div className="support-info">
            <span>1-877-943-6383</span>
            <span>care@satellitephonestore.com</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutSuccessPage;
