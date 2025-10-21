import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useCart } from '../contexts/CartContext';
import { useAuthenticatedApi } from '../services/authenticatedApi';
import { useNavigate } from 'react-router-dom';
import './CheckoutPage.css';

interface ShippingInfo {
  firstName: string;
  lastName: string;
  addressType: string;
  country: string;
  company: string;
  postalCode: string;
  phone: string;
  city: string;
  streetAddress: string;
  addressLine2: string;
  receiveTexts: boolean;
}

interface BillingInfo {
  paymentMethod: string;
  cardNumber: string;
  expiryDate: string;
  cvv: string;
  cardholderName: string;
}

const CheckoutPage: React.FC = () => {
  const { user, isAuthenticated } = useAuth();
  const { cartItems, getTotalPrice, cartId } = useCart();
  const authenticatedApi = useAuthenticatedApi();
  const navigate = useNavigate();

  const [shippingInfo, setShippingInfo] = useState<ShippingInfo>({
    firstName: 'Sathishkumar',
    lastName: 'Venkatesan',
    addressType: 'Residential',
    country: 'India',
    company: '',
    postalCode: '560043',
    phone: '919003386200',
    city: 'Vandavasi',
    streetAddress: 'Kammanil main road, kalayan nagar',
    addressLine2: 'Kalayan Nagar',
    receiveTexts: true,
  });

  const [billingInfo, setBillingInfo] = useState<BillingInfo>({
    paymentMethod: 'card',
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    cardholderName: '',
  });

  const [shippingMethod, setShippingMethod] = useState<string>('');
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  const subtotal = getTotalPrice();
  const taxes = subtotal * 0.1; // 10% tax
  const total = subtotal + taxes;

  const handleInputChange = (field: keyof ShippingInfo, value: string | boolean) => {
    setShippingInfo(prev => ({ ...prev, [field]: value }));
  };

  const handleBillingChange = (field: keyof BillingInfo, value: string) => {
    setBillingInfo(prev => ({ ...prev, [field]: value }));
  };

  const handleCheckout = async () => {
    if (!termsAccepted) {
      alert('Please accept the terms of service');
      return;
    }

    if (cartItems.length === 0) {
      alert('Your cart is empty');
      return;
    }

    setIsProcessing(true);
    try {
      // Create order first
      const orderData: any = {
        items: cartItems.map(item => ({
          productId: item.productId,
          quantity: item.quantity,
          price: item.price,
        })),
        shippingInfo: {
          firstName: shippingInfo.firstName,
          lastName: shippingInfo.lastName,
          address: `${shippingInfo.streetAddress}, ${shippingInfo.addressLine2}`,
          city: shippingInfo.city,
          postalCode: shippingInfo.postalCode,
          country: shippingInfo.country,
          phone: shippingInfo.phone,
        },
        billingInfo: {
          paymentMethod: billingInfo.paymentMethod,
        },
      };

      // Only include cartId if it's not null
      if (cartId !== null) {
        orderData.cartId = cartId;
      }

      // Create order
      const orderResponse = await authenticatedApi.orders.createOrder(orderData);
      console.log("ordes", orderResponse)
      const orderId = orderResponse.order.id;

      // Create Stripe checkout session
      const sessionResponse = await authenticatedApi.orders.createCheckoutSession(orderId);
      console.log("session", sessionResponse)
      const checkoutUrl = sessionResponse.data.url ??  sessionResponse.data.session.url;

      // Redirect to Stripe checkout
      window.location.href = checkoutUrl;
    } catch (error) {
      console.error('Checkout failed:', error);
      alert('Checkout failed. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="checkout-auth-required">
        <h2>Authentication Required</h2>
        <p>Please log in to proceed with checkout.</p>
        <button onClick={() => navigate('/')} className="btn-primary">
          Go to Login
        </button>
      </div>
    );
  }

  return (
    <div className="checkout-page">
      {/* Success Message */}
      <div className="success-banner">
        <span>✓</span>
        <span>You were successfully logged in and you are good to process your order</span>
        <button className="close-banner">×</button>
      </div>

      {/* Breadcrumbs */}
      <div className="breadcrumbs">
        <span>Home</span> <span>&gt;</span> <span>Checkout</span>
      </div>

      {/* Page Title */}
      <h1 className="checkout-title">Checkout</h1>

      <div className="checkout-content">
        {/* Left Column - Forms */}
        <div className="checkout-left">
          {/* Customer Information */}
          <div className="form-section">
            <h3>Customer Information</h3>
            <div className="form-group">
              <input
                type="email"
                value={user?.email || ''}
                readOnly
                className="form-input"
              />
              <button className="edit-btn">Edit</button>
            </div>
          </div>

          {/* Shipping Information */}
          <div className="form-section">
            <h3>Shipping Information</h3>
            <div className="form-row">
              <input
                type="text"
                placeholder="First Name"
                value={shippingInfo.firstName}
                onChange={(e) => handleInputChange('firstName', e.target.value)}
                className="form-input"
              />
              <input
                type="text"
                placeholder="Last Name"
                value={shippingInfo.lastName}
                onChange={(e) => handleInputChange('lastName', e.target.value)}
                className="form-input"
              />
            </div>
            
            <div className="form-row">
              <select
                value={shippingInfo.addressType}
                onChange={(e) => handleInputChange('addressType', e.target.value)}
                className="form-select"
              >
                <option value="Residential">Residential</option>
                <option value="Commercial">Commercial</option>
              </select>
              <select
                value={shippingInfo.country}
                onChange={(e) => handleInputChange('country', e.target.value)}
                className="form-select"
              >
                <option value="India">India</option>
                <option value="USA">USA</option>
                <option value="Canada">Canada</option>
              </select>
            </div>

            <input
              type="text"
              placeholder="Company"
              value={shippingInfo.company}
              onChange={(e) => handleInputChange('company', e.target.value)}
              className="form-input"
            />

            <div className="form-row">
              <input
                type="text"
                placeholder="Postal Code"
                value={shippingInfo.postalCode}
                onChange={(e) => handleInputChange('postalCode', e.target.value)}
                className="form-input"
              />
              <input
                type="tel"
                placeholder="Phone"
                value={shippingInfo.phone}
                onChange={(e) => handleInputChange('phone', e.target.value)}
                className="form-input"
              />
            </div>

            <input
              type="text"
              placeholder="City/Town"
              value={shippingInfo.city}
              onChange={(e) => handleInputChange('city', e.target.value)}
              className="form-input"
            />

            <input
              type="text"
              placeholder="Street Address"
              value={shippingInfo.streetAddress}
              onChange={(e) => handleInputChange('streetAddress', e.target.value)}
              className="form-input"
            />

            <input
              type="text"
              placeholder="Address Line 2"
              value={shippingInfo.addressLine2}
              onChange={(e) => handleInputChange('addressLine2', e.target.value)}
              className="form-input"
            />

            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={shippingInfo.receiveTexts}
                onChange={(e) => handleInputChange('receiveTexts', e.target.checked)}
              />
              Receive text messages on this phone
            </label>
          </div>

          {/* Shipping Method */}
          <div className="form-section">
            <h3>Shipping Method</h3>
            <div className="shipping-options">
              <button className="shipping-btn">FedEx Estimate shipping</button>
              <span className="or-text">OR</span>
              <button className="shipping-btn">UPS Estimate shipping</button>
              <span className="or-text">OR</span>
              <button className="shipping-btn">USPS Estimate shipping</button>
            </div>
            <select
              value={shippingMethod}
              onChange={(e) => setShippingMethod(e.target.value)}
              className="form-select"
            >
              <option value="">Select other method</option>
              <option value="express">Express Delivery</option>
              <option value="standard">Standard Delivery</option>
            </select>
          </div>

          {/* Billing Information */}
          <div className="form-section">
            <h3>Billing Information</h3>
            <div className="payment-logos">
              <span className="payment-logo">VISA</span>
              <span className="payment-logo">Mastercard</span>
              <span className="payment-logo">AMEX</span>
              <span className="payment-logo">DISCOVER</span>
            </div>

            <div className="payment-options">
              <label className="radio-label">
                <input
                  type="radio"
                  name="paymentMethod"
                  value="wire"
                  checked={billingInfo.paymentMethod === 'wire'}
                  onChange={(e) => handleBillingChange('paymentMethod', e.target.value)}
                />
                Wire transfer / Check
              </label>
              <label className="radio-label">
                <input
                  type="radio"
                  name="paymentMethod"
                  value="contact"
                  checked={billingInfo.paymentMethod === 'contact'}
                  onChange={(e) => handleBillingChange('paymentMethod', e.target.value)}
                />
                Please, contact me
              </label>
              <label className="radio-label">
                <input
                  type="radio"
                  name="paymentMethod"
                  value="person"
                  checked={billingInfo.paymentMethod === 'person'}
                  onChange={(e) => handleBillingChange('paymentMethod', e.target.value)}
                />
                Pay in person
              </label>
            </div>

            <div className="choose-payment">
              <h4>Choose a way to pay</h4>
              <div className="payment-cards">
                <div className="payment-card">
                  <div className="card-icon">💳</div>
                  <span>Card</span>
                </div>
                <div className="payment-card">
                  <div className="paypal-logo">PayPal</div>
                </div>
              </div>
            </div>

            <button className="add-save-btn">Add and save as default</button>
            <p className="security-text">Protected by reCAPTCHA V3</p>
          </div>
        </div>

        {/* Right Column - Order Summary */}
        <div className="checkout-right">
          <div className="order-summary">
            <h3>Purchase / Service Plans</h3>
            
            {cartItems.map((item) => (
              <div key={item.id} className="order-item">
                <div className="item-image">
                  <img src={item.imageUrl || '/placeholder-product.jpg'} alt={item.name} />
                </div>
                <div className="item-details">
                  <h4>{item.name}</h4>
                  <div className="item-price">
                    {item.originalPrice && (
                      <span className="original-price">${item.originalPrice.toFixed(2)}</span>
                    )}
                    <span className="current-price">${item.price.toFixed(2)}</span>
                  </div>
                  <div className="item-options">
                    {item.options && (
                      <>
                        {item.options.rollover && <span>Rollover (+$6.13)</span>}
                        {item.options.usaNumber && <span>USA Phone Number (+$6.13)</span>}
                        {item.options.activationFee && <span>Activation fee (+$50.00)</span>}
                        {item.options.damageInsurance && <span>Damage Insurance (+$10.00/Mo)</span>}
                        {item.options.refundableDeposit && <span>Refundable Deposit (+$0.00)</span>}
                      </>
                    )}
                  </div>
                  <div className="prorated-info">
                    Prorated current month and next month in the initial payment ${(item.price * item.quantity).toFixed(2)}
                  </div>
                </div>
              </div>
            ))}

            <div className="order-totals">
              <div className="total-line">
                <span>Order Subtotal:</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="total-line">
                <span>Taxes and Surcharges:</span>
                <span>${taxes.toFixed(2)}</span>
              </div>
              <div className="total-line">
                <span>Order Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
              <div className="total-line total-final">
                <span>Total To Pay</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>

            <div className="trust-badges">
              <div className="trust-badge">6,000+ Reviews</div>
              <div className="trust-badge">A+ rating</div>
              <div className="trust-badge">Comodo Secure</div>
            </div>

            <label className="terms-checkbox">
              <input
                type="checkbox"
                checked={termsAccepted}
                onChange={(e) => setTermsAccepted(e.target.checked)}
              />
              I have read and agree to the terms of service
            </label>

            <button
              className="buy-now-btn"
              onClick={handleCheckout}
              disabled={!termsAccepted || isProcessing}
            >
              {isProcessing ? 'Processing...' : 'Buy Now'}
            </button>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="checkout-footer">
        <div className="contact-info">
          <div className="contact-item">
            <strong>Call Us (24/7/365)</strong>
            <span>1-877-943-6383</span>
          </div>
          <div className="contact-item">
            <strong>Email Us</strong>
            <span>care@satellitephonestore.com</span>
          </div>
          <div className="contact-item">
            <strong>Live Chat</strong>
            <span>Monday - Friday | 8am - 8pm EST</span>
          </div>
        </div>
        <div className="emergency-info">
          <p>In case of emergency, if our main lines are down please use the following satellite numbers to reach us: 8816 2242 3262 or 8816 2246 9738</p>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
