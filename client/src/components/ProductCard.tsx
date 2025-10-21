import React from 'react';
import { useNavigate } from 'react-router-dom';

interface ProductCardProps {
  id: number;
  title: string;
  description: string;
  price: string;
  savings: string;
  originalPrice?: string;
  productType: 'phone' | 'hotspot' | 'duo';
}

const ProductCard: React.FC<ProductCardProps> = ({
  id,
  title,
  description,
  price,
  savings,
  originalPrice,
  productType
}) => {
  const navigate = useNavigate();

  const handleProductClick = () => {
    navigate(`/product/${id}`);
  };

  const handleShopNowClick = (e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent card click
    navigate(`/product/${id}`);
  };
  const renderProductImage = () => {
    switch (productType) {
      case 'phone':
        return (
          <div className="phone-mockup">
            <div className="phone-screen">Iridium</div>
            <div className="phone-card">150</div>
          </div>
        );
      case 'hotspot':
        return (
          <div className="hotspot-mockup">
            <div className="hotspot-device"></div>
            <div className="tablet-mockup">Iridium GO! exec</div>
          </div>
        );
      case 'duo':
        return (
          <div className="duo-phones">
            <div className="phone-mockup">
              <div className="phone-screen">Iridium</div>
            </div>
            <div className="phone-mockup">
              <div className="phone-screen">Iridium</div>
            </div>
            <div className="phone-card">300</div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="product-card" onClick={handleProductClick} style={{ cursor: 'pointer' }}>
      <h3 className="product-title">{title}</h3>
      <p className="product-description">{description}</p>
      <div className="product-pricing">
        <span className="price">{price}</span>
        <span className="savings">{savings}</span>
        {originalPrice && <span className="original-price">{originalPrice}</span>}
      </div>
      <div className="product-image">
        {renderProductImage()}
      </div>
      <div className="product-actions">
        <button className="shop-button" onClick={handleShopNowClick}>SHOP NOW</button>
        <button className="add-button" onClick={(e) => e.stopPropagation()}>+</button>
      </div>
    </div>
  );
};

export default ProductCard;
