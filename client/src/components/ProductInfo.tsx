import React, { useState } from 'react';
import { useCart } from '../contexts/CartContext';
import { useAuth } from '../contexts/AuthContext';

interface ProductInfoProps {
  product: {
    id: number;
    name: string;
    description: string;
    price: number;
    originalPrice?: number;
    savings?: number;
    savingsPercent?: number;
    stock: number;
    imageUrl?: string;
    sku?: string;
    tags?: string[];
  };
  selectedPackage: number;
  setSelectedPackage: (packageId: number) => void;
  selectedAirtime: string;
  setSelectedAirtime: (airtimeId: string) => void;
  quantity: number;
  setQuantity: (qty: number) => void;
  packages: Array<{ id: number; name: string; price: number }>;
  airtimePlans: Array<{ id: string; name: string; price: number; period: string }>;
  subtotal: number;
}

const ProductInfo: React.FC<ProductInfoProps> = ({
  product,
  selectedPackage,
  setSelectedPackage,
  selectedAirtime,
  setSelectedAirtime,
  quantity,
  setQuantity,
  packages,
  airtimePlans,
  subtotal
}) => {
  const [usaNumber, setUsaNumber] = useState(false);
  const [rolloverMins, setRolloverMins] = useState(false);
  const [buyOrRent, setBuyOrRent] = useState('buy');
  const { addToCart, isSaving } = useCart();
  const { isAuthenticated } = useAuth();

  const handleAddToCart = () => {
    if (!isAuthenticated) {
      alert('Please login to add items to cart');
      return;
    }
    
    addToCart({
      productId: product.id,
      name: product.name,
      price: product.price,
      originalPrice: product.originalPrice,
      quantity,
      imageUrl: product.imageUrl,
    });
  };

  return (
    <div className="product-info">
      {/* Product Meta Information */}
      <div className="product-meta">
        <span className="sku">SKU: {product.sku || 'GEKT2101'}</span>
        <span className="tags">Tags: {product.tags?.join(', ') || 'Iridium, Satellite Terminals'}</span>
        {product.stock > 0 ? (
          <span className="in-stock">✔ In Stock</span>
        ) : (
          <span className="out-of-stock">Out of Stock</span>
        )}
      </div>

      {/* Product Title */}
      <h1 className="product-title">{product.name}</h1>

      {/* Buy/Rent Toggle */}
      <div className="action-buttons">
        <button 
          className={`buy-button ${buyOrRent === 'buy' ? 'active' : ''}`}
          onClick={() => setBuyOrRent('buy')}
        >
          Buy
        </button>
        <button 
          className={`rent-button ${buyOrRent === 'rent' ? 'active' : ''}`}
          onClick={() => setBuyOrRent('rent')}
        >
          Rent
        </button>
      </div>

      {/* Pricing */}
      <div className="pricing">
        <span className="current-price">${product.price.toFixed(2)}</span>
        {product.originalPrice && (
          <span className="original-price">${product.originalPrice.toFixed(2)}</span>
        )}
        {product.savings && product.savingsPercent && (
          <span className="savings">
            Save ${product.savings.toFixed(2)} ({product.savingsPercent}%)
          </span>
        )}
        <p className="availability">Available with selected plans only</p>
      </div>

      {/* Package Selection */}
      <div className="package-selection">
        <p>Package: {packages[selectedPackage].name}</p>
        <div className="package-options">
          {packages.map((pkg) => (
            <div 
              key={pkg.id}
              className={`package-option ${selectedPackage === pkg.id ? 'selected' : ''}`}
              onClick={() => setSelectedPackage(pkg.id)}
            >
              <div className="package-icon">
                {pkg.id === 0 ? 'Mobile' : 'Package'}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Airtime Selection */}
      <div className="airtime-selection">
        <label htmlFor="airtime-plan">Select Airtime</label>
        <div className="airtime-dropdown-wrapper">
          <select
            id="airtime-plan"
            value={selectedAirtime}
            onChange={(e) => setSelectedAirtime(e.target.value)}
            className="airtime-dropdown"
          >
            {airtimePlans.map((plan) => (
              <option key={plan.id} value={plan.id}>
                {plan.name} - ${plan.price.toFixed(2)}/{plan.period}
              </option>
            ))}
          </select>
          <span className="dropdown-arrow">▼</span>
        </div>
        <div className="airtime-options">
          <label className="checkbox-label">
            <input
              type="checkbox"
              checked={usaNumber}
              onChange={() => setUsaNumber(!usaNumber)}
            />
            USA Number $0/Mo
          </label>
          <label className="checkbox-label">
            <input
              type="checkbox"
              checked={rolloverMins}
              onChange={() => setRolloverMins(!rolloverMins)}
            />
            Rollover Mins $10/Mo
          </label>
        </div>
      </div>

      {/* Subtotal */}
      <div className="subtotal">
        Subtotal: <span>${subtotal.toFixed(2)}</span>
      </div>

      {/* Quantity and Add to Cart */}
      <div className="add-to-cart-section">
        <div className="quantity-selector">
          <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>-</button>
          <span>{quantity}</span>
          <button onClick={() => setQuantity(quantity + 1)}>+</button>
        </div>
        <button 
          className={`add-to-cart-button ${!isAuthenticated ? 'login-required' : ''}`}
          onClick={handleAddToCart}
          disabled={isSaving}
        >
          {isSaving ? 'Saving...' : 
           !isAuthenticated ? 'Login to Add to Cart' : 
           'Add to Cart'}
        </button>
      </div>

      {/* Service Information */}
      <div className="service-info">
        <div className="info-item">
          <span className="info-icon">Phone</span>
          <span>Agent Available</span>
          <a href="tel:1-941-955-1020">1-941-955-1020</a>
        </div>
        <div className="info-item">
          <span className="info-icon">Delivery</span>
          <span>Fast Shipping</span>
        </div>
        <div className="info-item">
          <span className="info-icon">Return</span>
          <span>SPS 30 Day Return Policy</span>
        </div>
      </div>
    </div>
  );
};

export default ProductInfo;
