import React, { useState } from 'react';

interface ProductImageGalleryProps {
  mainImage: string;
  productName: string;
}

const ProductImageGallery: React.FC<ProductImageGalleryProps> = ({ mainImage, productName }) => {
  const [selectedImage, setSelectedImage] = useState(mainImage);
  const [showZoom, setShowZoom] = useState(false);

  // Mock thumbnail images - in a real app, these would come from props
  const thumbnails = [
    { src: mainImage, alt: 'Main view', hasVideo: false },
    { src: mainImage, alt: 'Side view', hasVideo: false },
    { src: mainImage, alt: 'Product demo', hasVideo: true },
    { src: mainImage, alt: 'Usage demo', hasVideo: true },
    { src: mainImage, alt: 'Back view', hasVideo: false }
  ];

  return (
    <div className="product-image-gallery">
      {/* Thumbnail Images */}
      <div className="thumbnail-images">
        {thumbnails.map((thumb, index) => (
          <div 
            key={index} 
            className={`thumbnail ${selectedImage === thumb.src ? 'active' : ''}`}
            onClick={() => setSelectedImage(thumb.src)}
          >
            <img src={thumb.src} alt={thumb.alt} />
            {thumb.hasVideo && <div className="video-play-icon">▶</div>}
          </div>
        ))}
      </div>

      {/* Main Image */}
      <div className="main-image-container">
        <div className="main-image" onClick={() => setShowZoom(true)}>
          <img src={selectedImage} alt={productName} />
          <div className="image-arrows">
            <button className="arrow-left">‹</button>
            <button className="arrow-right">›</button>
          </div>
          <button className="zoom-icon" onClick={() => setShowZoom(true)}>
            🔍
          </button>
        </div>
        
        {/* Product showcase with devices */}
        <div className="product-showcase">
          <div className="device-mockup">
            <div className="iridium-device">
              <div className="device-screen">Iridium GO! exec</div>
            </div>
          </div>
          <div className="tablet-mockup">
            <div className="tablet-screen">Iridium GO! exec</div>
            <div className="globe-icon">🌍</div>
          </div>
          <div className="phone-mockup">
            <div className="phone-screen">Iridium GO! exec</div>
            <div className="globe-icon">🌍</div>
          </div>
        </div>
      </div>

      {/* Zoom Modal */}
      {showZoom && (
        <div className="zoom-modal" onClick={() => setShowZoom(false)}>
          <div className="zoom-content">
            <img src={selectedImage} alt={productName} />
            <button className="close-zoom" onClick={() => setShowZoom(false)}>×</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductImageGallery;
