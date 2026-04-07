import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import './Orders.css';

function Orders() {
  const navigate = useNavigate();
  const { addToCart } = useCart();
  // In a real app, this would come from a backend/database
  const [orders] = useState([
    {
      id: 'ABC123XYZ',
      date: '2024-01-15T14:32:00',
      purchaseDate: '2024-01-15T14:32:00',
      transferDate: '2024-01-15T16:00:00',
      dispatchDate: '2024-01-15T18:15:00',
      items: [
        { name: 'Chocolate Cake', quantity: 1, price: 450 },
        { name: 'Butter Cookies', quantity: 2, price: 120 }
      ],
      total: 690,
      status: 'Dispatched'
    },
    {
      id: 'DEF456UVW',
      date: '2024-01-10T11:05:00',
      purchaseDate: '2024-01-10T11:05:00',
      transferDate: '2024-01-10T12:40:00',
      dispatchDate: null,
      items: [
        { name: 'Vanilla Cupcakes', quantity: 6, price: 50 },
        { name: 'Croissants', quantity: 4, price: 80 }
      ],
      total: 620,
      status: 'Transfer'
    }
  ]);

  const getStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case 'delivered':
        return '#28a745';
      case 'preparing':
        return '#ffc107';
      case 'pending':
        return '#dc3545';
      default:
        return '#6c757d';
    }
  };

  const handleReorder = (order) => {
    // Add all items from the order back to cart
    order.items.forEach(item => {
      // Find the product in our products list to get current pricing
      const products = [
        { id: 1, name: 'Chocolate Cake', price: 450 },
        { id: 2, name: 'Vanilla Cupcakes', price: 50 },
        { id: 3, name: 'Butter Cookies', price: 120 },
        { id: 4, name: 'Croissants', price: 80 },
        { id: 5, name: 'Brownies', price: 200 },
        { id: 6, name: 'Donuts', price: 60 },
      ];

      const product = products.find(p => p.name === item.name);
      if (product) {
        for (let i = 0; i < item.quantity; i++) {
          addToCart(product);
        }
      }
    });

    // Navigate to products page to show cart
    navigate('/products');
  };

  const handleTrackOrder = (orderId) => {
    // In a real app, this would open a tracking modal or page
    alert(`Tracking information for Order #${orderId}:\n\nOrder Status: Preparing\nEstimated Delivery: 2-3 hours\n\nWe'll send you updates via SMS and email.`);
  };

  const handleStartShopping = () => {
    navigate('/products');
  };

  return (
    <div className="orders">
      <h1>My Orders</h1>

      {orders.length === 0 ? (
        <div className="no-orders">
          <h2>No orders yet</h2>
          <p>You haven't placed any orders yet. Start shopping to see your order history here!</p>
          <button onClick={handleStartShopping} className="start-shopping-btn">
            Start Shopping
          </button>
        </div>
      ) : (
        <div className="orders-list">
          {orders.map(order => (
            <div key={order.id} className="order-card">
              <div className="order-header">
                <div className="order-info">
                  <h3>Order #{order.id}</h3>
                  <p className="order-date">{new Date(order.date).toLocaleDateString()}</p>
                </div>
                <div className="order-status">
                  <span
                    className="status-badge"
                    style={{ backgroundColor: getStatusColor(order.status) }}
                  >
                    {order.status}
                  </span>
                </div>
              </div>

              <div className="order-items">
                {order.items.map((item, index) => (
                  <div key={index} className="order-item">
                    <span className="item-name">{item.name}</span>
                    <span className="item-quantity">x{item.quantity}</span>
                    <span className="item-price">₹{item.price * item.quantity}</span>
                  </div>
                ))}
              </div>

              <div className="order-timeline">
                <div className="timeline-row">
                  <span className="timeline-label">Purchase</span>
                  <span>{new Date(order.purchaseDate).toLocaleString()}</span>
                </div>
                <div className="timeline-row">
                  <span className="timeline-label">Transfer</span>
                  <span>{order.transferDate ? new Date(order.transferDate).toLocaleString() : 'Pending'}</span>
                </div>
                <div className="timeline-row">
                  <span className="timeline-label">Dispatch</span>
                  <span>{order.dispatchDate ? new Date(order.dispatchDate).toLocaleString() : 'Pending'}</span>
                </div>
              </div>

              <div className="order-total">
                <strong>Total: ₹{order.total}</strong>
              </div>

              <div className="order-actions">
                <button
                  onClick={() => handleReorder(order)}
                  className="reorder-btn"
                >
                  🔄 Reorder
                </button>
                <button
                  onClick={() => handleTrackOrder(order.id)}
                  className="track-btn"
                >
                  📍 Track Order
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Orders;