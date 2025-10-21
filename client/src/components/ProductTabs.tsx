import React from 'react';

interface ProductTabsProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  airtimePlans: Array<{ id: string; name: string; price: number; period: string }>;
}

const ProductTabs: React.FC<ProductTabsProps> = ({ 
  activeTab, 
  setActiveTab, 
  airtimePlans 
}) => {
  const renderTabContent = () => {
    switch (activeTab) {
      case 'details':
        return (
          <div className="tab-content">
            <h3>Product Details</h3>
            <p>
              The Iridium GO! exec™ is a portable satellite Wi-Fi hotspot that provides global voice, data, and messaging connectivity. It's ideal for remote environments where traditional communication methods are unavailable.
            </p>
            <div className="product-features">
              <h4>Key Features:</h4>
              <ul>
                <li>Global voice and data coverage via Iridium satellite network</li>
                <li>Connect up to 5 smart devices simultaneously</li>
                <li>Compact and rugged design for harsh environments</li>
                <li>Emergency SOS button for critical situations</li>
                <li>Long-lasting battery life</li>
                <li>Weather-resistant construction</li>
              </ul>
            </div>
            <div className="technical-specs">
              <h4>Technical Specifications:</h4>
              <ul>
                <li>Dimensions: 6.3" x 3.1" x 1.2"</li>
                <li>Weight: 8.5 oz</li>
                <li>Battery Life: Up to 8 hours continuous use</li>
                <li>Operating Temperature: -20°C to +60°C</li>
                <li>Water Rating: IP65</li>
              </ul>
            </div>
          </div>
        );
      case 'airtime':
        return (
          <div className="tab-content">
            <h3>Airtime Plans</h3>
            <p className="minimum-term">All plans have a one-year minimum term.</p>
            <div className="plans-table">
              <table>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Minutes</th>
                    <th>Data</th>
                    <th>Price / Pay period</th>
                    <th>Device Price</th>
                  </tr>
                </thead>
                <tbody>
                  {airtimePlans.map((plan) => (
                    <tr key={plan.id}>
                      <td>{plan.name}</td>
                      <td>{plan.id === 'unlimited' ? 'Unlimited' : '500'}</td>
                      <td>{plan.id === 'unlimited' ? 'Unlimited' : '1GB'}</td>
                      <td>${plan.price.toFixed(2)}/{plan.period}</td>
                      <td>{plan.id === 'unlimited' ? 'Included' : 'Additional'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="plan-features">
              <h4>Plan Features:</h4>
              <ul>
                <li>Global satellite coverage</li>
                <li>Voice and data services</li>
                <li>Emergency SOS functionality</li>
                <li>24/7 customer support</li>
                <li>Flexible plan options</li>
              </ul>
            </div>
          </div>
        );
      case 'documentation':
        return (
          <div className="tab-content">
            <h3>Documentation</h3>
            <p>Find user manuals, quick start guides, and technical specifications here.</p>
            <div className="documentation-links">
              <div className="doc-category">
                <h4>User Guides</h4>
                <ul>
                  <li><a href="#" className="doc-link">Iridium GO! exec User Manual (PDF)</a></li>
                  <li><a href="#" className="doc-link">Quick Start Guide (PDF)</a></li>
                  <li><a href="#" className="doc-link">Setup Instructions (PDF)</a></li>
                </ul>
              </div>
              <div className="doc-category">
                <h4>Technical Documentation</h4>
                <ul>
                  <li><a href="#" className="doc-link">Technical Specifications</a></li>
                  <li><a href="#" className="doc-link">Safety Information</a></li>
                  <li><a href="#" className="doc-link">Warranty Information</a></li>
                </ul>
              </div>
              <div className="doc-category">
                <h4>Software & Apps</h4>
                <ul>
                  <li><a href="#" className="doc-link">Iridium GO! App Download</a></li>
                  <li><a href="#" className="doc-link">Firmware Updates</a></li>
                  <li><a href="#" className="doc-link">Compatibility Guide</a></li>
                </ul>
              </div>
            </div>
          </div>
        );
      case 'reviews':
        return (
          <div className="tab-content">
            <h3>Customer Reviews</h3>
            <div className="reviews-summary">
              <div className="rating-overview">
                <span className="rating-stars">★★★★★</span>
                <span className="rating-text">4.8 out of 5 stars</span>
                <span className="review-count">(12 reviews)</span>
              </div>
            </div>
            <div className="reviews-list">
              <div className="review-item">
                <div className="review-header">
                  <span className="reviewer-name">John D.</span>
                  <span className="review-rating">★★★★★</span>
                  <span className="review-date">2 days ago</span>
                </div>
                <p className="review-text">
                  "Excellent device for remote work. The connectivity is reliable and the setup was straightforward. Highly recommended for anyone working in remote locations."
                </p>
              </div>
              <div className="review-item">
                <div className="review-header">
                  <span className="reviewer-name">Sarah M.</span>
                  <span className="review-rating">★★★★☆</span>
                  <span className="review-date">1 week ago</span>
                </div>
                <p className="review-text">
                  "Great product overall. The battery life could be better, but the global coverage is exactly what we needed for our expedition."
                </p>
              </div>
              <div className="review-item">
                <div className="review-header">
                  <span className="reviewer-name">Mike R.</span>
                  <span className="review-rating">★★★★★</span>
                  <span className="review-date">2 weeks ago</span>
                </div>
                <p className="review-text">
                  "Perfect for emergency situations. The SOS feature gives us peace of mind when working in remote areas. Customer service is also excellent."
                </p>
              </div>
            </div>
            <div className="write-review">
              <h4>Write a Review</h4>
              <p>Share your experience with this product to help other customers.</p>
              <button className="write-review-button">Write Review</button>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="product-tabs">
      <div className="tab-headers">
        <button
          className={`tab-header ${activeTab === 'details' ? 'active' : ''}`}
          onClick={() => setActiveTab('details')}
        >
          Product Details
        </button>
        <button
          className={`tab-header ${activeTab === 'airtime' ? 'active' : ''}`}
          onClick={() => setActiveTab('airtime')}
        >
          Airtime Plans
        </button>
        <button
          className={`tab-header ${activeTab === 'documentation' ? 'active' : ''}`}
          onClick={() => setActiveTab('documentation')}
        >
          Documentation
        </button>
        <button
          className={`tab-header ${activeTab === 'reviews' ? 'active' : ''}`}
          onClick={() => setActiveTab('reviews')}
        >
          Reviews
        </button>
      </div>
      <div className="tab-content-wrapper">
        {renderTabContent()}
      </div>
    </div>
  );
};

export default ProductTabs;
