const API_URL = process.env.REACT_APP_API_URL || '/api';

const getHeaders = (includeAuth = true) => {
  const headers = { 'Content-Type': 'application/json' };
  if (includeAuth) {
    const userInfo = localStorage.getItem('userInfo');
    if (userInfo) {
      const { token } = JSON.parse(userInfo);
      if (token) headers.Authorization = `Bearer ${token}`;
    }
  }
  return headers;
};

const handleResponse = async (response) => {
  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.message || 'Something went wrong');
  }
  return data;
};

export const authAPI = {
  register: (userData) =>
    fetch(`${API_URL}/auth/register`, {
      method: 'POST',
      headers: getHeaders(false),
      body: JSON.stringify(userData),
    }).then(handleResponse),

  login: (credentials) =>
    fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: getHeaders(false),
      body: JSON.stringify(credentials),
    }).then(handleResponse),

  getProfile: () =>
    fetch(`${API_URL}/auth/profile`, { headers: getHeaders() }).then(handleResponse),

  updateProfile: (userData) =>
    fetch(`${API_URL}/auth/profile`, {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify(userData),
    }).then(handleResponse),
};

export const productAPI = {
  getProducts: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return fetch(`${API_URL}/products?${query}`, { headers: getHeaders(false) }).then(handleResponse);
  },

  getProductById: (id) =>
    fetch(`${API_URL}/products/${id}`, { headers: getHeaders(false) }).then(handleResponse),

  getCategories: () =>
    fetch(`${API_URL}/products/categories`, { headers: getHeaders(false) }).then(handleResponse),

  createProduct: (productData) =>
    fetch(`${API_URL}/products`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(productData),
    }).then(handleResponse),

  updateProduct: (id, productData) =>
    fetch(`${API_URL}/products/${id}`, {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify(productData),
    }).then(handleResponse),

  deleteProduct: (id) =>
    fetch(`${API_URL}/products/${id}`, {
      method: 'DELETE',
      headers: getHeaders(),
    }).then(handleResponse),
};

export const cartAPI = {
  getCart: () => fetch(`${API_URL}/cart`, { headers: getHeaders() }).then(handleResponse),

  addToCart: (productId, quantity = 1) =>
    fetch(`${API_URL}/cart`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({ productId, quantity }),
    }).then(handleResponse),

  updateCartItem: (productId, quantity) =>
    fetch(`${API_URL}/cart/${productId}`, {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify({ quantity }),
    }).then(handleResponse),

  removeFromCart: (productId) =>
    fetch(`${API_URL}/cart/${productId}`, {
      method: 'DELETE',
      headers: getHeaders(),
    }).then(handleResponse),
};

export const orderAPI = {
  placeOrder: (orderData) =>
    fetch(`${API_URL}/orders`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(orderData),
    }).then(handleResponse),

  getMyOrders: () => fetch(`${API_URL}/orders/myorders`, { headers: getHeaders() }).then(handleResponse),

  getOrderById: (id) => fetch(`${API_URL}/orders/${id}`, { headers: getHeaders() }).then(handleResponse),

  getAllOrders: () => fetch(`${API_URL}/orders/admin/all`, { headers: getHeaders() }).then(handleResponse),

  updateOrderStatus: (id, status) =>
    fetch(`${API_URL}/orders/admin/${id}`, {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify({ status }),
    }).then(handleResponse),

  getAllUsers: () => fetch(`${API_URL}/orders/admin/users`, { headers: getHeaders() }).then(handleResponse),

  updateUserRole: (id, role) =>
    fetch(`${API_URL}/orders/admin/users/${id}`, {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify({ role }),
    }).then(handleResponse),

  deleteUser: (id) =>
    fetch(`${API_URL}/orders/admin/users/${id}`, {
      method: 'DELETE',
      headers: getHeaders(),
    }).then(handleResponse),
};

export const calculateCartTotal = (cart) => {
  if (!cart || !cart.items) return 0;
  return cart.items.reduce((total, item) => {
    if (item.product && item.product.price) {
      return total + item.product.price * item.quantity;
    }
    return total;
  }, 0);
};

export const FREE_SHIPPING_THRESHOLD = 999;
export const SHIPPING_FEE = 49;

export const formatPrice = (price) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(price);
};
