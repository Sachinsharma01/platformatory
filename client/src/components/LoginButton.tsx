import React from 'react';
import { useAuth } from '../contexts/AuthContext';

const LoginButton: React.FC = () => {
  const { user, login, logout, isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <div className="login-section">
        <span>Loading...</span>
      </div>
    );
  }

  if (isAuthenticated) {
    return (
      <div className="user-info">
        <div className="user-profile">
          {user?.picture && (
            <img 
              src={user.picture} 
              alt={user.name} 
              className="user-avatar"
              style={{ width: '32px', height: '32px', borderRadius: '50%', marginRight: '8px' }}
            />
          )}
          <span>Welcome, {user?.name}</span>
        </div>
        <button onClick={logout} className="logout-btn">
          Logout
        </button>
      </div>
    );
  }

  return (
    <div className="login-section">
      <button onClick={login} className="login-btn">
        Login
      </button>
    </div>
  );
};

export default LoginButton;
