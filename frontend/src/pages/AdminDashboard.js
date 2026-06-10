import React, { useState, useEffect } from 'react';
import { productAPI, orderAPI, formatPrice } from '../services/api';

const CATEGORIES = ['Electronics', 'Clothing', 'Books', 'Home', 'Sports', 'Beauty', 'Toys', 'Other'];

const emptyProduct = {
  name: '',
  description: '',
  price: '',
  category: 'Electronics',
  image: '',
  stock: '',
  brand: '',
};

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('products');
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [productForm, setProductForm] = useState(emptyProduct);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const data = await productAPI.getProducts({ limit: 100 });
      setProducts(data.products);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const data = await orderAPI.getAllOrders();
      setOrders(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const data = await orderAPI.getAllUsers();
      setUsers(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setError('');
    setMessage('');
    if (activeTab === 'products') fetchProducts();
    if (activeTab === 'orders') fetchOrders();
    if (activeTab === 'users') fetchUsers();
  }, [activeTab]);

  const handleProductChange = (e) => {
    setProductForm({ ...productForm, [e.target.name]: e.target.value });
  };

  const validateProduct = () => {
    if (!productForm.name.trim()) { setError('Product name is required'); return false; }
    if (!productForm.description.trim()) { setError('Description is required'); return false; }
    if (!productForm.price || Number(productForm.price) < 0) { setError('Valid price is required'); return false; }
    if (!productForm.category) { setError('Category is required'); return false; }
    return true;
  };

  const handleProductSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');
    if (!validateProduct()) return;

    try {
      const data = {
        ...productForm,
        price: Number(productForm.price),
        stock: Number(productForm.stock) || 0,
      };

      if (editingProduct) {
        await productAPI.updateProduct(editingProduct._id, data);
        setMessage('Product updated successfully');
      } else {
        await productAPI.createProduct(data);
        setMessage('Product created successfully');
      }

      setShowForm(false);
      setEditingProduct(null);
      setProductForm(emptyProduct);
      fetchProducts();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleEditProduct = (product) => {
    setEditingProduct(product);
    setProductForm({
      name: product.name,
      description: product.description,
      price: product.price,
      category: product.category,
      image: product.image,
      stock: product.stock,
      brand: product.brand || '',
    });
    setShowForm(true);
  };

  const handleDeleteProduct = async (id) => {
    if (!window.confirm('Are you sure you want to delete this product?')) return;
    try {
      await productAPI.deleteProduct(id);
      setMessage('Product deleted');
      fetchProducts();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleOrderStatus = async (orderId, status) => {
    try {
      await orderAPI.updateOrderStatus(orderId, status);
      setMessage('Order status updated');
      fetchOrders();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleUserRole = async (userId, role) => {
    try {
      await orderAPI.updateUserRole(userId, role);
      setMessage('User role updated');
      fetchUsers();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDeleteUser = async (userId) => {
    if (!window.confirm('Are you sure you want to delete this user?')) return;
    try {
      await orderAPI.deleteUser(userId);
      setMessage('User deleted');
      fetchUsers();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="admin-page">
      <div className="container">
        <h1>Admin Dashboard</h1>

        {message && <div className="alert alert-success">{message}</div>}
        {error && <div className="alert alert-error">{error}</div>}

        <div className="admin-tabs">
          <button className={activeTab === 'products' ? 'active' : ''} onClick={() => setActiveTab('products')}>
            Products ({products.length})
          </button>
          <button className={activeTab === 'orders' ? 'active' : ''} onClick={() => setActiveTab('orders')}>
            Orders ({orders.length})
          </button>
          <button className={activeTab === 'users' ? 'active' : ''} onClick={() => setActiveTab('users')}>
            Users ({users.length})
          </button>
        </div>

        {loading && <p className="loading-text">Loading...</p>}

        {activeTab === 'products' && (
          <div className="admin-section">
            <div className="section-actions">
              <button
                className="btn btn-primary"
                onClick={() => {
                  setShowForm(!showForm);
                  setEditingProduct(null);
                  setProductForm(emptyProduct);
                }}
              >
                {showForm ? 'Cancel' : 'Add Product'}
              </button>
            </div>

            {showForm && (
              <form onSubmit={handleProductSubmit} className="admin-form">
                <h3>{editingProduct ? 'Edit Product' : 'Add New Product'}</h3>
                <div className="form-row">
                  <div className="form-group">
                    <label>Name</label>
                    <input name="name" value={productForm.name} onChange={handleProductChange} required />
                  </div>
                  <div className="form-group">
                    <label>Brand</label>
                    <input name="brand" value={productForm.brand} onChange={handleProductChange} />
                  </div>
                </div>
                <div className="form-group">
                  <label>Description</label>
                  <textarea name="description" value={productForm.description} onChange={handleProductChange} rows="3" required />
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Price (₹)</label>
                    <input type="number" name="price" value={productForm.price} onChange={handleProductChange} min="0" step="0.01" required />
                  </div>
                  <div className="form-group">
                    <label>Stock</label>
                    <input type="number" name="stock" value={productForm.stock} onChange={handleProductChange} min="0" />
                  </div>
                  <div className="form-group">
                    <label>Category</label>
                    <select name="category" value={productForm.category} onChange={handleProductChange}>
                      {CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>{cat}</option>
                      ))}
                    </select>
                  </div>
                </div>
                <div className="form-group">
                  <label>Image URL</label>
                  <input name="image" value={productForm.image} onChange={handleProductChange} placeholder="https://..." />
                </div>
                <button type="submit" className="btn btn-primary">
                  {editingProduct ? 'Update Product' : 'Create Product'}
                </button>
              </form>
            )}

            <div className="admin-table-wrapper">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Image</th>
                    <th>Name</th>
                    <th>Category</th>
                    <th>Price</th>
                    <th>Stock</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {products.map((product) => (
                    <tr key={product._id}>
                      <td><img src={product.image} alt={product.name} className="table-img" /></td>
                      <td>{product.name}</td>
                      <td>{product.category}</td>
                      <td>{formatPrice(product.price)}</td>
                      <td>{product.stock}</td>
                      <td className="actions">
                        <button className="btn btn-outline btn-sm" onClick={() => handleEditProduct(product)}>Edit</button>
                        <button className="btn btn-danger btn-sm" onClick={() => handleDeleteProduct(product._id)}>Delete</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'orders' && (
          <div className="admin-section">
            <div className="admin-table-wrapper">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Order ID</th>
                    <th>Customer</th>
                    <th>Date</th>
                    <th>Total</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map((order) => (
                    <tr key={order._id}>
                      <td>{order._id.slice(-8).toUpperCase()}</td>
                      <td>{order.user?.name}<br /><small>{order.user?.email}</small></td>
                      <td>{new Date(order.createdAt).toLocaleDateString()}</td>
                      <td>{formatPrice(order.totalPrice)}</td>
                      <td>
                        <select
                          value={order.status}
                          onChange={(e) => handleOrderStatus(order._id, e.target.value)}
                        >
                          <option value="Pending">Pending</option>
                          <option value="Processing">Processing</option>
                          <option value="Shipped">Shipped</option>
                          <option value="Delivered">Delivered</option>
                          <option value="Cancelled">Cancelled</option>
                        </select>
                      </td>
                      <td>{order.orderItems.length} item(s)</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'users' && (
          <div className="admin-section">
            <div className="admin-table-wrapper">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Phone</th>
                    <th>Role</th>
                    <th>Joined</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((u) => (
                    <tr key={u._id}>
                      <td>{u.name}</td>
                      <td>{u.email}</td>
                      <td>{u.phone || '-'}</td>
                      <td>
                        <select value={u.role} onChange={(e) => handleUserRole(u._id, e.target.value)}>
                          <option value="user">User</option>
                          <option value="admin">Admin</option>
                        </select>
                      </td>
                      <td>{new Date(u.createdAt).toLocaleDateString()}</td>
                      <td>
                        <button className="btn btn-danger btn-sm" onClick={() => handleDeleteUser(u._id)}>Delete</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
