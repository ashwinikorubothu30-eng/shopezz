import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { orderAPI, formatPrice } from '../services/api';
import Loading from '../components/Loading';

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [expandedOrder, setExpandedOrder] = useState(null);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const data = await orderAPI.getMyOrders();
        setOrders(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  const getStatusClass = (status) => {
    const map = {
      Pending: 'status-pending',
      Processing: 'status-processing',
      Shipped: 'status-shipped',
      Delivered: 'status-delivered',
      Cancelled: 'status-cancelled',
    };
    return map[status] || '';
  };

  if (loading) return <Loading />;

  return (
    <div className="orders-page">
      <div className="container">
        <h1>My Orders</h1>
        {error && <div className="alert alert-error">{error}</div>}

        {orders.length === 0 ? (
          <div className="empty-state">
            <h3>No orders yet</h3>
            <p>When you place an order, it will appear here.</p>
            <Link to="/products" className="btn btn-primary">Start Shopping</Link>
          </div>
        ) : (
          <div className="orders-list">
            {orders.map((order) => (
              <div key={order._id} className="order-card">
                <div
                  className="order-header"
                  onClick={() => setExpandedOrder(expandedOrder === order._id ? null : order._id)}
                >
                  <div className="order-info">
                    <p><strong>Order ID:</strong> {order._id.slice(-8).toUpperCase()}</p>
                    <p><strong>Date:</strong> {new Date(order.createdAt).toLocaleDateString()}</p>
                    <p><strong>Total:</strong> {formatPrice(order.totalPrice)}</p>
                  </div>
                  <span className={`status-badge ${getStatusClass(order.status)}`}>
                    {order.status}
                  </span>
                </div>

                {expandedOrder === order._id && (
                  <div className="order-details">
                    <div className="order-items-list">
                      <h4>Items</h4>
                      {order.orderItems.map((item, index) => (
                        <div key={index} className="order-item-row">
                          <img src={item.image} alt={item.name} />
                          <div>
                            <p>{item.name}</p>
                            <p>{item.quantity} x {formatPrice(item.price)}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="order-shipping">
                      <h4>Shipping Address</h4>
                      <p>{order.shippingAddress.street}</p>
                      <p>{order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.zipCode}</p>
                      <p>{order.shippingAddress.country}</p>
                    </div>
                    <div className="order-pricing">
                      <p>Items: {formatPrice(order.itemsPrice)}</p>
                      <p>Shipping: {order.shippingPrice === 0 ? 'FREE' : formatPrice(order.shippingPrice)}</p>
                      <p>Tax: {formatPrice(order.taxPrice)}</p>
                      <p><strong>Total: {formatPrice(order.totalPrice)}</strong></p>
                      <p>Payment: {order.paymentMethod}</p>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Orders;
