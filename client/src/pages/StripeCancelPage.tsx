import React from 'react';
import { useNavigate } from 'react-router-dom';
import './StripeCancelPage.css';

const StripeCancelPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="stripe-cancel-page">
      <div className="cancel-container">
        <div className="cancel-icon">
          <span>✕</span>
        </div>
        <h1>Payment Cancelled</h1>
        <p className="cancel-message">
          Your payment was cancelled. No charges have been made to your account.
        </p>
        
        <div className="cancel-details">
          <h3>What happened?</h3>
          <ul>
            <li>You cancelled the payment process</li>
            <li>No money has been charged to your account</li>
            <li>Your cart items are still saved</li>
            <li>You can try again anytime</li>
          </ul>
        </div>

        <div className="cancel-actions">
          <button 
            className="btn-primary"
            onClick={() => navigate('/checkout')}
          >
            Try Again
          </button>
          <button 
            className="btn-secondary"
            onClick={() => navigate('/')}
          >
            Continue Shopping
          </button>
        </div>

        <div className="contact-support">
          <p>Need help with payment? Contact our support team:</p>
          <div className="support-info">
            <span>1-877-943-6383</span>
            <span>care@satellitephonestore.com</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StripeCancelPage;
