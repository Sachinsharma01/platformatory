import React, { useState } from 'react';
import { useCart } from '../contexts/CartContext';
import Cart from './Cart';

const CartIcon: React.FC = () => {
  const { cartCount } = useCart();
  const [isCartOpen, setIsCartOpen] = useState(false);

  const handleCartClick = () => {
    setIsCartOpen(true);
  };

  const handleCloseCart = () => {
    setIsCartOpen(false);
  };

  return (
    <>
      <div className="cart-icon" onClick={handleCartClick}>
        Cart
        {cartCount > 0 && (
          <span className="cart-count">{cartCount}</span>
        )}
      </div>
      
      <Cart isOpen={isCartOpen} onClose={handleCloseCart} />
    </>
  );
};

export default CartIcon;
