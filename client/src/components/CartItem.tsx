import React from 'react';
import { useCart } from '../contexts/CartContext';
import type { CartItem as CartItemType } from '../contexts/CartContext';

interface CartItemProps {
  item: CartItemType;
}

const CartItem: React.FC<CartItemProps> = ({ item }) => {
  const { removeFromCart } = useCart();

  const handleRemove = () => {
    removeFromCart(item.id);
  };

  return (
    <div className="cart-item">
      <div className="cart-item-image">
        <img 
          src={item.imageUrl || '/images/placeholder.jpg'} 
          alt={item.name}
          onError={(e) => {
            (e.target as HTMLImageElement).src = '/images/placeholder.jpg';
          }}
        />
        <button className="remove-item" onClick={handleRemove}>
          Delete
        </button>
      </div>
      
      <div className="cart-item-details">
        <h4 className="cart-item-name">{item.name}</h4>
        
        <div className="cart-item-pricing">
          {item.originalPrice && item.originalPrice > item.price && (
            <span className="original-price">${item.originalPrice.toFixed(2)}</span>
          )}
          <span className="current-price">${item.price.toFixed(2)}</span>
        </div>

        {item.plan && (
          <div className="cart-item-plan">
            <div className="plan-info">
              <span className="plan-name">{item.plan.name}</span>
              <span className="plan-price">${item.plan.price.toFixed(2)}</span>
            </div>
            <p className="plan-description">{item.plan.description}</p>
            <div className="plan-icon">
              {item.plan.name.includes('150') ? '150' : 'GO! exec'}
            </div>
          </div>
        )}

        <div className="cart-item-options">
          {item.options?.rollover && (
            <div className="option-item">
              <span>✓</span> Rollover (+$6.13)
            </div>
          )}
          {item.options?.usaNumber && (
            <div className="option-item">
              <span>✓</span> USA Phone Number (+$6.13)
            </div>
          )}
          {item.options?.damageInsurance && (
            <div className="option-item">
              <span>✓</span> Damage Insurance (+$10.00/Mo)
            </div>
          )}
          {item.options?.activationFee && (
            <div className="option-item">
              <span>✓</span> Activation fee (+$50.00)
            </div>
          )}
          {item.options?.refundableDeposit && (
            <div className="option-item">
              <span>✓</span> Refundable Deposit (+$50.00)
            </div>
          )}
        </div>

        <div className="cart-item-subtotal">
          <strong>Subtotal: ${item.subtotal.toFixed(2)}</strong>
        </div>
      </div>
    </div>
  );
};

export default CartItem;
