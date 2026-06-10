import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { cartAPI, calculateCartTotal } from '../services/api';
import { useAuth } from './AuthContext';

const CartContext = createContext();

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within CartProvider');
  }
  return context;
};

export const CartProvider = ({ children }) => {
  const { isAuthenticated } = useAuth();
  const [cart, setCart] = useState({ items: [] });
  const [loading, setLoading] = useState(false);

  const fetchCart = useCallback(async () => {
    if (!isAuthenticated) {
      setCart({ items: [] });
      return;
    }
    try {
      setLoading(true);
      const data = await cartAPI.getCart();
      setCart(data);
    } catch {
      setCart({ items: [] });
    } finally {
      setLoading(false);
    }
  }, [isAuthenticated]);

  useEffect(() => {
    fetchCart();
  }, [fetchCart]);

  const addToCart = async (productId, quantity = 1) => {
    const data = await cartAPI.addToCart(productId, quantity);
    setCart(data);
    return data;
  };

  const updateQuantity = async (productId, quantity) => {
    const data = await cartAPI.updateCartItem(productId, quantity);
    setCart(data);
    return data;
  };

  const removeFromCart = async (productId) => {
    const data = await cartAPI.removeFromCart(productId);
    setCart(data);
    return data;
  };

  const cartCount = cart.items?.reduce((sum, item) => sum + item.quantity, 0) || 0;
  const cartTotal = calculateCartTotal(cart);

  const value = {
    cart,
    loading,
    cartCount,
    cartTotal,
    addToCart,
    updateQuantity,
    removeFromCart,
    fetchCart,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};
