'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

export interface OrderItem {
  id: string;
  name: string;
  partNumber: string;
  price: number;
  quantity: number;
  image: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  date: string;
  status: 'processing' | 'shipped' | 'delivered' | 'cancelled';
  statusText: string;
  totalPrice: number;
  items: OrderItem[];
  trackingCode?: string;
  shippingAddress: string;
}

export interface UserProfile {
  phone: string;
  firstName: string;
  lastName: string;
  province: string;
  city: string;
  postalAddress: string;
  postalCode: string;
  isLoggedIn: boolean;
}

interface AuthContextType {
  user: UserProfile | null;
  orders: Order[];
  loginWithPhone: (phone: string, firstName?: string, lastName?: string) => void;
  updateProfile: (updatedData: Partial<UserProfile>) => void;
  logout: () => void;
  addOrder: (newOrder: Omit<Order, 'id' | 'orderNumber' | 'date'>) => void;
}

const defaultOrders: Order[] = [
  {
    id: 'ord-101',
    orderNumber: 'MY-982341',
    date: '۱۴۰۳/۰۵/۰۲ - ۱۴:۳۰',
    status: 'processing',
    statusText: 'در حال پردازش و انبارداری',
    totalPrice: 2850000,
    trackingCode: '۲۸۴۹۱۰۲۰۳۹۴۸',
    shippingAddress: 'تهران، خیابان چراغ برق، کوچه آفتاب، پلاک ۴۲، واحد ۳',
    items: [
      {
        id: 'p1',
        name: 'لنت ترمز جلو چری تیگو ۵',
        partNumber: 'T11-3501080',
        price: 1850000,
        quantity: 1,
        image: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=500&auto=format&fit=crop&q=80'
      },
      {
        id: 'p2',
        name: 'فیلتر روغن اصلی ام‌وی‌ام X22',
        partNumber: 'J42-1012010',
        price: 500000,
        quantity: 2,
        image: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=500&auto=format&fit=crop&q=80'
      }
    ]
  },
  {
    id: 'ord-102',
    orderNumber: 'MY-871290',
    date: '۱۴۰۳/۰۴/۱۸ - ۰۹:۱۵',
    status: 'delivered',
    statusText: 'تحویل داده شده به مشتری',
    totalPrice: 4200000,
    trackingCode: '۱۹۸۲۳۰۴۹۱۲۸۳',
    shippingAddress: 'اصفهان، خیابان بزرگمهر، خیابان ۲۲ بهمن، بن‌بست چهارم، پلاک ۱۲',
    items: [
      {
        id: 'p3',
        name: 'تسمه تایم دایکو جک S5 موتور ۲۰۰۰',
        partNumber: '1025011FB010',
        price: 4200000,
        quantity: 1,
        image: 'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?w=500&auto=format&fit=crop&q=80'
      }
    ]
  }
];

const defaultUser: UserProfile = {
  phone: '09123456789',
  firstName: 'امیرحسین',
  lastName: 'احمدی',
  province: 'تهران',
  city: 'تهران',
  postalAddress: 'خیابان چراغ برق، کوچه آفتاب، پلاک ۴۲، واحد ۳',
  postalCode: '۱۱۴۵۹۳۸۲۹۱',
  isLoggedIn: true
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserProfile | null>(() => {
    if (typeof window === 'undefined') return defaultUser;
    try {
      const storedUser = localStorage.getItem('mryadaki_auth_user');
      return storedUser ? JSON.parse(storedUser) : defaultUser;
    } catch {
      return defaultUser;
    }
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    if (typeof window === 'undefined') return defaultOrders;
    try {
      const storedOrders = localStorage.getItem('mryadaki_orders');
      return storedOrders ? JSON.parse(storedOrders) : defaultOrders;
    } catch {
      return defaultOrders;
    }
  });

  const loginWithPhone = (phone: string, firstName = 'کاربر', lastName = 'گرامی') => {
    const newUser: UserProfile = {
      phone,
      firstName,
      lastName,
      province: 'تهران',
      city: 'تهران',
      postalAddress: 'خیابان آزادی، خیابان حبیب‌اللهی، پلاک ۱۰',
      postalCode: '۱۴۵۸۹۳۲۱۶۷',
      isLoggedIn: true
    };
    setUser(newUser);
    localStorage.setItem('mryadaki_auth_user', JSON.stringify(newUser));
  };

  const updateProfile = (updatedData: Partial<UserProfile>) => {
    if (!user) return;
    const newProfile = { ...user, ...updatedData };
    setUser(newProfile);
    localStorage.setItem('mryadaki_auth_user', JSON.stringify(newProfile));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('mryadaki_auth_user');
  };

  const addOrder = (newOrder: Omit<Order, 'id' | 'orderNumber' | 'date'>) => {
    const createdOrder: Order = {
      ...newOrder,
      id: `ord-${Date.now()}`,
      orderNumber: `MY-${Math.floor(100000 + Math.random() * 900000)}`,
      date: new Date().toLocaleDateString('fa-IR', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit'
      })
    };

    const updatedOrders = [createdOrder, ...orders];
    setOrders(updatedOrders);
    localStorage.setItem('mryadaki_orders', JSON.stringify(updatedOrders));
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        orders,
        loginWithPhone,
        updateProfile,
        logout,
        addOrder
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
