import React, { createContext, useContext, useState, useEffect } from 'react';
import { trackAddToCart } from '../lib/analytics';

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem('hairnature-archive-cart');
    return savedCart ? JSON.parse(savedCart) : [];
  });

  const [discountCode, setDiscountCode] = useState(() => {
    return localStorage.getItem('hairnature-discount') || null;
  });

  useEffect(() => {
    localStorage.setItem('hairnature-archive-cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    if (discountCode) {
      localStorage.setItem('hairnature-discount', discountCode);
    }
  }, [discountCode]);

  const addToCart = (product, quantity = 1) => {
    trackAddToCart(product, quantity); // Analytics tracking
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === product.id);
      if (existingItem) {
        return prevCart.map(item =>
          item.id === product.id ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [...prevCart, { ...product, quantity }];
    });
  };

  const removeFromCart = (productId) => {
    setCart(prevCart => prevCart.filter(item => item.id !== productId));
  };

  const updateQuantity = (productId, quantity) => {
    if (quantity < 1) return;
    setCart(prevCart =>
      prevCart.map(item =>
        item.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const applyDiscount = (code) => {
    if (code.toUpperCase() === 'CHRONICLES15') {
      setDiscountCode('CHRONICLES15');
      return true;
    }
    return false;
  };

  const clearCart = () => setCart([]);

  const cartCount = cart.reduce((count, item) => count + item.quantity, 0);
  const subtotal = cart.reduce((total, item) => total + item.price * item.quantity, 0);
  
  const discountAmount = discountCode === 'CHRONICLES15' ? subtotal * 0.15 : 0;
  const cartTotal = subtotal - discountAmount;

  return (
    <CartContext.Provider value={{ 
      cart, 
      addToCart, 
      removeFromCart, 
      updateQuantity, 
      clearCart, 
      cartCount, 
      subtotal,
      discountAmount,
      discountCode,
      applyDiscount,
      cartTotal 
    }}>
      {children}
    </CartContext.Provider>
  );
};
