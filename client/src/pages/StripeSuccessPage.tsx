import React, { useEffect, useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import './StripeSuccessPage.css';

const StripeSuccessPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { clearCart } = useCart();
  const [loading, setLoading] = useState(true);
  const [sessionId, setSessionId] = useState<string | null>(null);

  useEffect(() => {
    const sessionIdParam = searchParams.get('session_id');
    if (sessionIdParam) {
      setSessionId(sessionIdParam);
      // Clear cart on successful payment
      clearCart();
    }
    setLoading(false);
  }, [searchParams, clearCart]);

  if (loading) {
    return (
      <div className="stripe-success-page">
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>Processing your payment...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="stripe-success-page">
      <div className="success-container">
        <div className="success-icon">
          <span>✓</span>
        </div>
        <h1>Payment Successful!</h1>
        <p className="success-message">
          Thank you for your purchase. Your payment has been processed successfully.
        </p>
        
        {sessionId && (
          <div className="session-info">
            <p><strong>Session ID:</strong> {sessionId}</p>
          </div>
        )}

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

export default StripeSuccessPage;
