import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  addToCart,
  deleteCartItem,
  getCart,
  placeOrder,
  updateCart,
} from '../services/api';
import { useAuth } from './AuthContext';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const { token, isAuthenticated } = useAuth();
  const [items, setItems] = useState([]);
  const [totalAmount, setTotalAmount] = useState(0);
  const [loading, setLoading] = useState(false);

  const refreshCart = async () => {
    if (!isAuthenticated) {
      setItems([]);
      setTotalAmount(0);
      return;
    }

    setLoading(true);
    try {
      const data = await getCart(token);
      setItems(data.items || []);
      setTotalAmount(data.total_amount || 0);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    refreshCart();
  }, [isAuthenticated, token]);

  const addItem = async (productId, quantity = 1) => {
    if (!isAuthenticated) throw new Error('Please login to add items');
    await addToCart(token, { product_id: productId, quantity });
    await refreshCart();
  };

  const updateItem = async (productId, quantity) => {
    await updateCart(token, { product_id: productId, quantity });
    await refreshCart();
  };

  const removeItem = async (productId) => {
    await deleteCartItem(token, { product_id: productId });
    await refreshCart();
  };

  const checkout = async () => {
    const data = await placeOrder(token);
    await refreshCart();
    return data;
  };

  const value = useMemo(
    () => ({
      items,
      totalAmount,
      loading,
      refreshCart,
      addItem,
      updateItem,
      removeItem,
      checkout,
    }),
    [items, totalAmount, loading]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within CartProvider');
  }
  return context;
}
