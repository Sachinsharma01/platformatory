import React from 'react';
import ProductCard from './ProductCard';
import { useProducts } from '../hooks/useProducts';

const ProductsSection: React.FC = () => {
  const { products, loading, error } = useProducts({ limit: 10 });

  if (loading) {
    return (
      <section className="products-section">
        <div className="loading">Loading products...</div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="products-section">
        <div className="error">Error loading products: {error}</div>
      </section>
    );
  }

  // Transform API data to match ProductCard props
  const transformedProducts = products.map((product) => {
    // Determine product type based on name
    let productType: 'phone' | 'hotspot' | 'duo' = 'phone';
    if (product.name.toLowerCase().includes('go') || product.name.toLowerCase().includes('hotspot')) {
      productType = 'hotspot';
    } else if (product.name.toLowerCase().includes('duo')) {
      productType = 'duo';
    }

    // Format price display
    const priceDisplay = product.price < 1000 
      ? `Only $${product.price.toFixed(2)}/mo.`
      : `$${product.price.toFixed(2)}`;

    return {
      id: product.id,
      title: product.name,
      description: product.description || '',
      price: priceDisplay,
      savings: `Save $${Math.floor(product.price * 0.2).toFixed(0)}`, // Mock savings
      originalPrice: product.price > 1000 ? `$${(product.price * 1.3).toFixed(2)}` : undefined,
      productType,
      imageUrl: product.imageUrl
    };
  });

  return (
    <section className="products-section">
      <div className="products-grid">
        {transformedProducts.map((product, index) => (
          <ProductCard
            key={index}
            id={product.id}
            title={product.title}
            description={product.description}
            price={product.price}
            savings={product.savings}
            originalPrice={product.originalPrice}
            productType={product.productType}
          />
        ))}
      </div>

      {/* Carousel Navigation */}
      <div className="carousel-nav">
        <div className="carousel-dots">
          <span className="dot active"></span>
          <span className="dot"></span>
          <span className="dot"></span>
        </div>
        <div className="carousel-arrows">
          <button className="arrow-btn">‹</button>
          <button className="arrow-btn">›</button>
        </div>
      </div>
    </section>
  );
};

export default ProductsSection;
