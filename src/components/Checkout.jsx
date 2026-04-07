import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import './Checkout.css';

function Checkout() {
  const { cart, updateQuantity, removeFromCart, getCartTotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [customerInfo, setCustomerInfo] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    pincode: '',
    packagingType: 'standard',
    deliveryTime: 'standard',
    deliveryDate: '',
    specialInstructions: ''
  });
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderId, setOrderId] = useState('');

  const taxRate = 0.05; // 5% tax
  const deliveryFee = 50; // Fixed delivery fee

  const getPackagingCost = () => {
    switch (customerInfo.packagingType) {
      case 'premium': return 50;
      case 'luxury': return 150;
      default: return 0;
    }
  };

  const getDeliveryCost = () => {
    switch (customerInfo.deliveryTime) {
      case 'express': return 30;
      case 'scheduled': return 20;
      default: return 0;
    }
  };

  const subtotal = getCartTotal();
  const packagingCost = getPackagingCost();
  const deliveryCost = getDeliveryCost();
  const tax = subtotal * taxRate;
  const total = subtotal + tax + deliveryFee + packagingCost + deliveryCost;

  const handleQuantityChange = (productId, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(productId);
    } else {
      updateQuantity(productId, newQuantity);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setCustomerInfo(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (cart.length === 0) {
      alert('Your cart is empty!');
      return;
    }

    // Validate required fields
    const requiredFields = ['name', 'email', 'phone', 'address', 'city', 'pincode'];
    const missingFields = requiredFields.filter(field => !customerInfo[field].trim());

    if (missingFields.length > 0) {
      alert(`Please fill in: ${missingFields.join(', ')}`);
      return;
    }

    if (customerInfo.deliveryTime === 'scheduled' && !customerInfo.deliveryDate) {
      alert('Please select a delivery date and time for scheduled delivery.');
      return;
    }

    try {
      const orderData = {
        items: cart,
        customerInfo,
        total,
        packaging: customerInfo.packagingType,
        delivery: customerInfo.deliveryTime,
        deliveryDate: customerInfo.deliveryDate,
        paymentMethod,
        specialInstructions: customerInfo.specialInstructions
      };

      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(orderData),
      });

      if (!response.ok) throw new Error('Failed to place order');

      const order = await response.json();

      setOrderId(order.id);
      setOrderPlaced(true);
      clearCart();
    } catch (error) {
      console.error('Error placing order:', error);
      alert('Failed to place order. Please try again.');
    }
  };

  if (orderPlaced) {
    return (
      <div className="checkout">
        <div className="order-confirmation">
          <div className="confirmation-icon">✅</div>
          <h1>Order Confirmed!</h1>
          <p className="order-id">Order ID: <strong>{orderId}</strong></p>
          <p>Thank you for your order! We'll start preparing your delicious items right away.</p>
          <p>You'll receive a confirmation email shortly with your order details.</p>
          <div className="confirmation-actions">
            <button onClick={() => navigate('/')} className="home-btn">
              Back to Home
            </button>
            <button onClick={() => navigate('/orders')} className="orders-btn">
              View My Orders
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="checkout">
        <div className="empty-cart">
          <h1>Your Cart is Empty</h1>
          <p>Add some delicious items to your cart before checkout.</p>
          <button onClick={() => navigate('/products')} className="shop-btn">
            Start Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="checkout">
      <h1>Checkout</h1>

      <div className="checkout-content">
        <div className="checkout-left">
          <div className="cart-items">
            <h2>Your Order</h2>
            {cart.map(item => (
              <div key={item.id} className="cart-item">
                <div className="item-info">
                  <h3>{item.name}</h3>
                  <p className="item-price">₹{item.price} each</p>
                </div>
                <div className="quantity-controls">
                  <button
                    onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                    className="qty-btn"
                  >
                    -
                  </button>
                  <span className="quantity">{item.quantity}</span>
                  <button
                    onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                    className="qty-btn"
                  >
                    +
                  </button>
                </div>
                <div className="item-total">
                  ₹{item.price * item.quantity}
                </div>
                <button
                  onClick={() => removeFromCart(item.id)}
                  className="remove-btn"
                >
                  🗑️
                </button>
              </div>
            ))}
          </div>

          <form onSubmit={handleSubmit} id="checkout-form" className="customer-form">
            <h2>Delivery Information</h2>

            <div className="form-row">
              <div className="form-group">
                <label>Full Name *</label>
                <input
                  type="text"
                  name="name"
                  value={customerInfo.name}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="form-group">
                <label>Email *</label>
                <input
                  type="email"
                  name="email"
                  value={customerInfo.email}
                  onChange={handleInputChange}
                  required
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Phone Number *</label>
                <input
                  type="tel"
                  name="phone"
                  value={customerInfo.phone}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="form-group">
                <label>Pincode *</label>
                <input
                  type="text"
                  name="pincode"
                  value={customerInfo.pincode}
                  onChange={handleInputChange}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label>Delivery Address *</label>
              <textarea
                name="address"
                value={customerInfo.address}
                onChange={handleInputChange}
                rows="3"
                required
                placeholder="Enter your complete delivery address"
              />
            </div>

            <div className="form-group">
              <label>City *</label>
              <input
                type="text"
                name="city"
                value={customerInfo.city}
                onChange={handleInputChange}
                required
              />
            </div>

            <div className="packaging-section">
              <h3>Packaging Options</h3>
              <div className="packaging-options">
                <label className="option-card">
                  <input
                    type="radio"
                    name="packagingType"
                    value="standard"
                    checked={customerInfo.packagingType === 'standard'}
                    onChange={handleInputChange}
                  />
                  <div className="option-content">
                    <h4>Standard Box</h4>
                    <p>Basic packaging - ₹0</p>
                    <small>Perfect for everyday orders</small>
                  </div>
                </label>
                <label className="option-card">
                  <input
                    type="radio"
                    name="packagingType"
                    value="premium"
                    checked={customerInfo.packagingType === 'premium'}
                    onChange={handleInputChange}
                  />
                  <div className="option-content">
                    <h4>Premium Gift Box</h4>
                    <p>Elegant gift packaging - ₹50</p>
                    <small>Beautiful presentation for special occasions</small>
                  </div>
                </label>
                <label className="option-card">
                  <input
                    type="radio"
                    name="packagingType"
                    value="luxury"
                    checked={customerInfo.packagingType === 'luxury'}
                    onChange={handleInputChange}
                  />
                  <div className="option-content">
                    <h4>Luxury Gift Basket</h4>
                    <p>Premium basket with ribbons - ₹150</p>
                    <small>Ultimate presentation for celebrations</small>
                  </div>
                </label>
              </div>
            </div>

            <div className="delivery-section">
              <h3>Delivery Time</h3>
              <div className="delivery-options">
                <label className="option-card">
                  <input
                    type="radio"
                    name="deliveryTime"
                    value="standard"
                    checked={customerInfo.deliveryTime === 'standard'}
                    onChange={handleInputChange}
                  />
                  <div className="option-content">
                    <h4>Standard Delivery</h4>
                    <p>2-3 hours - ₹0</p>
                    <small>Normal delivery time</small>
                  </div>
                </label>
                <label className="option-card">
                  <input
                    type="radio"
                    name="deliveryTime"
                    value="express"
                    checked={customerInfo.deliveryTime === 'express'}
                    onChange={handleInputChange}
                  />
                  <div className="option-content">
                    <h4>Express Delivery</h4>
                    <p>1 hour - ₹30</p>
                    <small>Fast delivery service</small>
                  </div>
                </label>
                <label className="option-card">
                  <input
                    type="radio"
                    name="deliveryTime"
                    value="scheduled"
                    checked={customerInfo.deliveryTime === 'scheduled'}
                    onChange={handleInputChange}
                  />
                  <div className="option-content">
                    <h4>Schedule Delivery</h4>
                    <p>Choose your time - ₹20</p>
                    <small>Pick specific delivery time</small>
                  </div>
                </label>
              </div>
            </div>

            {customerInfo.deliveryTime === 'scheduled' && (
              <div className="form-group">
                <label>Delivery Date & Time *</label>
                <input
                  type="datetime-local"
                  name="deliveryDate"
                  value={customerInfo.deliveryDate}
                  onChange={handleInputChange}
                  required={customerInfo.deliveryTime === 'scheduled'}
                />
              </div>
            )}

            <div className="form-group">
              <label>Special Instructions (Optional)</label>
              <textarea
                name="specialInstructions"
                value={customerInfo.specialInstructions}
                onChange={handleInputChange}
                rows="3"
                placeholder="Any special delivery instructions, dietary requirements, or notes for our team..."
              />
            </div>

            <div className="payment-section">
              <h3>Payment Method</h3>
              <div className="payment-options">
                <label className="payment-option">
                  <input
                    type="radio"
                    value="card"
                    checked={paymentMethod === 'card'}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                  />
                  <span>Credit/Debit Card</span>
                </label>
                <label className="payment-option">
                  <input
                    type="radio"
                    value="upi"
                    checked={paymentMethod === 'upi'}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                  />
                  <span>UPI</span>
                </label>
                <label className="payment-option">
                  <input
                    type="radio"
                    value="cod"
                    checked={paymentMethod === 'cod'}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                  />
                  <span>Cash on Delivery</span>
                </label>
              </div>
            </div>
          </form>
        </div>

        <div className="checkout-right">
          <div className="order-summary">
            <h2>Order Summary</h2>

            <div className="summary-row">
              <span>Subtotal:</span>
              <span>₹{subtotal}</span>
            </div>

            <div className="summary-row">
              <span>Packaging ({customerInfo.packagingType}):</span>
              <span>₹{packagingCost}</span>
            </div>

            <div className="summary-row">
              <span>Delivery ({customerInfo.deliveryTime}):</span>
              <span>₹{deliveryCost}</span>
            </div>

            {customerInfo.deliveryDate && (
              <div className="summary-row">
                <span>Scheduled for:</span>
                <span>{new Date(customerInfo.deliveryDate).toLocaleString()}</span>
              </div>
            )}

            <div className="summary-row">
              <span>Tax (5%):</span>
              <span>₹{tax.toFixed(2)}</span>
            </div>

            <div className="summary-row">
              <span>Delivery Fee:</span>
              <span>₹{deliveryFee}</span>
            </div>

            <div className="summary-row total-row">
              <span><strong>Total:</strong></span>
              <span><strong>₹{total.toFixed(2)}</strong></span>
            </div>

            <button type="submit" form="checkout-form" className="place-order-btn">
              Place Order - ₹{total.toFixed(2)}
            </button>

            <p className="delivery-note">
              🚚 Free delivery on orders above ₹1000
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Checkout;