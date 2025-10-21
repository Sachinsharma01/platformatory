import React, { useState } from 'react';
import ProductImageGallery from './ProductImageGallery';
import ProductInfo from './ProductInfo';
import ProductTabs from './ProductTabs';

interface ProductDetailsProps {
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
}

const ProductDetails: React.FC<ProductDetailsProps> = ({ product }) => {
  const [selectedPackage, setSelectedPackage] = useState(0);
  const [selectedAirtime, setSelectedAirtime] = useState('unlimited');
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('airtime'); // Start with airtime tab as shown in image

  const airtimePlans = [
    { id: 'unlimited', name: 'Iridium Go Unlimited Plan', price: 259.95, period: 'Mo' },
    { id: 'basic', name: 'Iridium Go Basic Plan', price: 99.95, period: 'Mo' },
    { id: 'premium', name: 'Iridium Go Premium Plan', price: 399.95, period: 'Mo' }
  ];

  const packages = [
    { id: 0, name: 'Iridium GO! exec™ Mobile Satellite Internet WI-FI Hotspot', price: product.price },
    { id: 1, name: 'Iridium GO! exec™ with Extended Warranty', price: product.price + 200 }
  ];

  const calculateSubtotal = () => {
    const selectedPlan = airtimePlans.find(plan => plan.id === selectedAirtime);
    const packagePrice = packages[selectedPackage].price;
    const airtimePrice = selectedPlan ? selectedPlan.price : 0;
    return (packagePrice + airtimePrice) * quantity;
  };

  return (
    <div className="product-details">
      {/* Breadcrumbs */}
      <div className="breadcrumbs">
        <span>Home</span> &gt; <span>Buy Catalog</span> &gt; <span>Satellite Terminals</span> &gt; <span>{product.name}</span>
      </div>

      <div className="product-details-content">
        {/* Product Images */}
        <div className="product-images-section">
          <ProductImageGallery 
            mainImage={product.imageUrl || '/images/iridium-go-exec.jpg'}
            productName={product.name}
          />
        </div>

        {/* Product Information */}
        <div className="product-info-section">
          <ProductInfo
            product={product}
            selectedPackage={selectedPackage}
            setSelectedPackage={setSelectedPackage}
            selectedAirtime={selectedAirtime}
            setSelectedAirtime={setSelectedAirtime}
            quantity={quantity}
            setQuantity={setQuantity}
            packages={packages}
            airtimePlans={airtimePlans}
            subtotal={calculateSubtotal()}
          />
        </div>
      </div>

      {/* Product Tabs */}
      <div className="product-tabs-section">
        <ProductTabs 
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          airtimePlans={airtimePlans}
        />
      </div>
    </div>
  );
};

export default ProductDetails;
