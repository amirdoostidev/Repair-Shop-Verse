'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { products, Product } from '@/lib/data';

export interface CartItem {
  id: string;
  product: Product;
  quantity: number;
}

export interface ShippingAddress {
  fullName: string;
  phone: string;
  province: string;
  city: string;
  postalCode: string;
  addressDetail: string;
  notes?: string;
}

interface CartContextType {
  items: CartItem[];
  addToCart: (productId: string, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  totalItems: number;
  subtotal: number;
  totalDiscount: number;
  finalTotal: number;
  address: ShippingAddress;
  setAddress: React.Dispatch<React.SetStateAction<ShippingAddress>>;
  shippingMethod: 'tipax' | 'chapar';
  setShippingMethod: (method: 'tipax' | 'chapar') => void;
  paymentMethod: 'bank-melli' | 'zarinpal';
  setPaymentMethod: (method: 'bank-melli' | 'zarinpal') => void;
}

const defaultAddress: ShippingAddress = {
  fullName: 'علی محمدی',
  phone: '۰۹۱۲۳۴۵۶۷۸۹',
  province: 'تهران',
  city: 'تهران',
  postalCode: '۱۹۸۷۶۵۴۳۲۱',
  addressDetail: 'خیابان ولیعصر، نرسیده به میدان ونک، بن‌بست آفتاب، پلاک ۱۲، واحد ۴',
  notes: 'لطفا قبل از ارسال با تحویل‌گیرنده هماهنگ شود.'
};

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(() => {
    if (typeof window !== 'undefined') {
      try {
        const saved = localStorage.getItem('yadaki_china_cart');
        if (saved) {
          const parsed = JSON.parse(saved);
          if (Array.isArray(parsed) && parsed.length > 0) {
            return parsed;
          }
        }
      } catch (e) {
        console.error('Error loading cart from localStorage', e);
      }
    }

    if (products.length >= 2) {
      return [
        { id: products[0].id, product: products[0], quantity: 1 },
        { id: products[1].id, product: products[1], quantity: 2 }
      ];
    }
    return [];
  });

  const [address, setAddress] = useState<ShippingAddress>(defaultAddress);
  const [shippingMethod, setShippingMethod] = useState<'tipax' | 'chapar'>('tipax');
  const [paymentMethod, setPaymentMethod] = useState<'bank-melli' | 'zarinpal'>('bank-melli');

  // Save to localStorage when items change
  useEffect(() => {
    try {
      localStorage.setItem('yadaki_china_cart', JSON.stringify(items));
    } catch (e) {
      console.error('Error saving cart to localStorage', e);
    }
  }, [items]);

  const addToCart = (productId: string, qty: number = 1) => {
    setItems((prev) => {
      const existingIndex = prev.findIndex((item) => item.id === productId);
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += qty;
        return updated;
      }
      const prod = products.find((p) => p.id === productId);
      if (!prod) return prev;
      return [...prev, { id: productId, product: prod, quantity: qty }];
    });
  };

  const removeFromCart = (productId: string) => {
    setItems((prev) => prev.filter((item) => item.id !== productId));
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setItems((prev) =>
      prev.map((item) => (item.id === productId ? { ...item, quantity } : item))
    );
  };

  const clearCart = () => {
    setItems([]);
  };

  const totalItems = items.reduce((acc, item) => acc + item.quantity, 0);

  // Subtotal without discount
  const subtotal = items.reduce((acc, item) => {
    return acc + item.product.price * item.quantity;
  }, 0);

  // Sample discount calculation (10% special discount on subtotal if over 1,000,000)
  const totalDiscount = subtotal > 1000000 ? Math.round(subtotal * 0.08) : 0;
  const finalTotal = subtotal - totalDiscount;

  return (
    <CartContext.Provider
      value={{
        items,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        totalItems,
        subtotal,
        totalDiscount,
        finalTotal,
        address,
        setAddress,
        shippingMethod,
        setShippingMethod,
        paymentMethod,
        setPaymentMethod
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
