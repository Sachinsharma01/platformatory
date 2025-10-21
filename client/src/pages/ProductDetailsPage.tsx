import React from 'react';
import { useParams } from 'react-router-dom';
import ProductDetails from '../components/ProductDetails';
import HomeButton from '../components/HomeButton';
import { useProduct } from '../hooks/useProducts';

const ProductDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const productId = id ? parseInt(id, 10) : 1;
  const { product, loading, error } = useProduct(productId);

  if (loading) {
    return (
      <div className="product-details-page">
        <HomeButton />
        <div className="loading">Loading product details...</div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="product-details-page">
        <HomeButton />
        <div className="error-message">
          <h2>Product not found</h2>
          <p>{error || 'The product you\'re looking for doesn\'t exist.'}</p>
        </div>
      </div>
    );
  }

  // Transform API product to match ProductDetails props
  const transformedProduct = {
    id: product.id,
    name: product.name,
    description: product.description || '',
    price: product.price,
    originalPrice: product.price > 1000 ? product.price * 1.3 : undefined,
    savings: product.price > 1000 ? product.price * 0.3 : undefined,
    savingsPercent: product.price > 1000 ? 23 : undefined,
    stock: product.stock,
    imageUrl: product.imageUrl || undefined,
    sku: `SKU-${product.id}`,
    tags: ['Iridium', 'Satellite Terminals']
  };

  return (
    <div className="product-details-page">
      <ProductDetails product={transformedProduct} />
    </div>
  );
};

export default ProductDetailsPage;
