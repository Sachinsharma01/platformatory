import React from 'react';
import CartIcon from './CartIcon';
import LoginButton from './LoginButton';

const Header: React.FC = () => {
  return (
    <header className="header">
      <div className="header-content">
        <div className="logo-section">
          <span className="logo">Starlink</span>
          <span className="dropdown-arrow">▼</span>
        </div>
        <nav className="nav-links">
          <a href="#" className="nav-link">Shop ▼</a>
          <a href="#" className="nav-link">Rent ▼</a>
        </nav>
        <div className="header-actions">
          <LoginButton />
          <CartIcon />
        </div>
      </div>
    </header>
  );
};

export default Header;
