import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { orderAPI, formatPrice, FREE_SHIPPING_THRESHOLD, SHIPPING_FEE } from '../services/api';
import Loading from '../components/Loading';

const Cart = () => {
  const { cart, loading, cartTotal, updateQuantity, removeFromCart } = useCart();
  const { user } = useAuth();
  const [showCheckout, setShowCheckout] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(null);
  const [error, setError] = useState('');
  const [placing, setPlacing] = useState(false);
  const [shippingAddress, setShippingAddress] = useState({
    street: user?.address?.street || '',
    city: user?.address?.city || '',
    state: user?.address?.state || '',
    zipCode: user?.address?.zipCode || '',
    country: user?.address?.country || '',
  });

  const shippingPrice = cartTotal > FREE_SHIPPING_THRESHOLD ? 0 : cartTotal > 0 ? SHIPPING_FEE : 0;
  const taxPrice = Number((cartTotal * 0.1).toFixed(2));
  const totalPrice = cartTotal + shippingPrice + taxPrice;

  const handleQuantityChange = async (productId, newQty) => {
    if (newQty < 1) return;
    try {
      setError('');
      await updateQuantity(productId, newQty);
    } catch (err) {
      setError(err.message);
    }
  };

  const handleRemove = async (productId) => {
    try {
      setError('');
      await removeFromCart(productId);
    } catch (err) {
      setError(err.message);
    }
  };

  const validateAddress = () => {
    const { street, city, state, zipCode, country } = shippingAddress;
    if (!street.trim() || !city.trim() || !state.trim() || !zipCode.trim() || !country.trim()) {
      setError('Please fill in all shipping address fields');
      return false;
    }
    return true;
  };

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    if (!validateAddress()) return;

    try {
      setPlacing(true);
      setError('');
      const order = await orderAPI.placeOrder({
        shippingAddress,
        paymentMethod: 'Cash on Delivery',
      });
      setOrderPlaced(order);
      setShowCheckout(false);
    } catch (err) {
      setError(err.message);
    } finally {
      setPlacing(false);
    }
  };

  if (loading) return <Loading />;

  if (orderPlaced) {
    return (
      <div className="container page-content">
        <div className="order-confirmation">
          <div className="confirmation-icon">✓</div>
          <h1>Order Confirmed!</h1>
          <p>Thank you for your purchase. Your order has been placed successfully.</p>
          <div className="order-summary-box">
            <p><strong>Order ID:</strong> {orderPlaced._id}</p>
            <p><strong>Total:</strong> {formatPrice(orderPlaced.totalPrice)}</p>
            <p><strong>Status:</strong> {orderPlaced.status}</p>
            <p><strong>Payment:</strong> {orderPlaced.paymentMethod}</p>
          </div>
          <div className="confirmation-actions">
            <Link to="/orders" className="btn btn-primary">View Orders</Link>
            <Link to="/products" className="btn btn-outline">Continue Shopping</Link>
          </div>
        </div>
      </div>
    );
  }

  if (!cart.items || cart.items.length === 0) {
    return (
      <div className="container page-content">
        <div className="empty-state">
          <h2>Your Cart is Empty</h2>
          <p>Looks like you haven&apos;t added any products yet.</p>
          <Link to="/products" className="btn btn-primary">Start Shopping</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="container">
        <h1>Shopping Cart</h1>
        {error && <div className="alert alert-error">{error}</div>}

        <div className="cart-layout">
          <div className="cart-items">
            {cart.items.map((item) => (
              <div key={item.product._id} className="cart-item">
                <img src={item.product.image} alt={item.product.name} />
                <div className="cart-item-info">
                  <Link to={`/products/${item.product._id}`}>
                    <h3>{item.product.name}</h3>
                  </Link>
                  <p className="cart-item-price">{formatPrice(item.product.price)}</p>
                </div>
                <div className="cart-item-quantity">
                  <button onClick={() => handleQuantityChange(item.product._id, item.quantity - 1)}>-</button>
                  <span>{item.quantity}</span>
                  <button
                    onClick={() => handleQuantityChange(item.product._id, item.quantity + 1)}
                    disabled={item.quantity >= item.product.stock}
                  >
                    +
                  </button>
                </div>
                <div className="cart-item-total">
                  {formatPrice(item.product.price * item.quantity)}
                </div>
                <button
                  className="btn-remove"
                  onClick={() => handleRemove(item.product._id)}
                  aria-label="Remove item"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <h2>Order Summary</h2>
            <div className="summary-row">
              <span>Subtotal</span>
              <span>{formatPrice(cartTotal)}</span>
            </div>
            <div className="summary-row">
              <span>Shipping</span>
              <span>{shippingPrice === 0 ? 'FREE' : formatPrice(shippingPrice)}</span>
            </div>
            <div className="summary-row">
              <span>Tax (10%)</span>
              <span>{formatPrice(taxPrice)}</span>
            </div>
            <div className="summary-row total">
              <span>Total</span>
              <span>{formatPrice(totalPrice)}</span>
            </div>
            {cartTotal <= FREE_SHIPPING_THRESHOLD && cartTotal > 0 && (
              <p className="shipping-note">Add {formatPrice(FREE_SHIPPING_THRESHOLD - cartTotal)} more for free shipping!</p>
            )}

            {!showCheckout ? (
              <button className="btn btn-primary btn-block" onClick={() => setShowCheckout(true)}>
                Proceed to Checkout
              </button>
            ) : (
              <form onSubmit={handlePlaceOrder} className="checkout-form">
                <h3>Shipping Address</h3>
                <div className="form-group">
                  <label>Street Address</label>
                  <input
                    type="text"
                    value={shippingAddress.street}
                    onChange={(e) => setShippingAddress({ ...shippingAddress, street: e.target.value })}
                    required
                  />
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>City</label>
                    <input
                      type="text"
                      value={shippingAddress.city}
                      onChange={(e) => setShippingAddress({ ...shippingAddress, city: e.target.value })}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>State</label>
                    <input
                      type="text"
                      value={shippingAddress.state}
                      onChange={(e) => setShippingAddress({ ...shippingAddress, state: e.target.value })}
                      required
                    />
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Zip Code</label>
                    <input
                      type="text"
                      value={shippingAddress.zipCode}
                      onChange={(e) => setShippingAddress({ ...shippingAddress, zipCode: e.target.value })}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Country</label>
                    <input
                      type="text"
                      value={shippingAddress.country}
                      onChange={(e) => setShippingAddress({ ...shippingAddress, country: e.target.value })}
                      required
                    />
                  </div>
                </div>
                <p className="payment-method">Payment: Cash on Delivery</p>
                <button type="submit" className="btn btn-primary btn-block" disabled={placing}>
                  {placing ? 'Placing Order...' : 'Place Order'}
                </button>
                <button type="button" className="btn btn-outline btn-block" onClick={() => setShowCheckout(false)}>
                  Back to Cart
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
