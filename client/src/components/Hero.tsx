import React from 'react';
import { useNavigate } from 'react-router-dom';

const Hero: React.FC = () => {
  const navigate = useNavigate();

  return (
    <section className="hero">
      <h1 className="hero-title">Save Big on Iridium Phones & Plans</h1>
      <p className="hero-description">
        Iridium satellite phones give you 100% global coverage, making them your lifeline when you're working in extreme or remote environments - for professionals in maritime, aviation, scientific research, and government sectors where a failed connection is not an option.
      </p>
      <div className="hero-actions">
        <button 
          className="btn-primary"
          onClick={() => navigate('/checkout-demo')}
        >
          View Checkout Demo
        </button>
      </div>
    </section>
  );
};

export default Hero;
