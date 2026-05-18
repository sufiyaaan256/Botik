import React, { createContext, useContext, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { post } from '../lib/api';

const AuthContext = createContext(null);

const decodeToken = (token) => {
  try {
    const payload = token.split('.')[1];
    return JSON.parse(atob(payload));
  } catch {
    return null;
  }
};

export const AuthProvider = ({ children }) => {
  const [shop, setShop] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // On mount: restore session from localStorage
  useEffect(() => {
    const token = localStorage.getItem('botik_token');
    const shopData = localStorage.getItem('botik_shop');
    if (token && shopData) {
      const decoded = decodeToken(token);
      // Check expiry
      if (decoded && decoded.exp * 1000 > Date.now()) {
        setShop(JSON.parse(shopData));
      } else {
        localStorage.removeItem('botik_token');
        localStorage.removeItem('botik_shop');
      }
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    const data = await post('/api/auth/login', { email, password });
    localStorage.setItem('botik_token', data.token);
    localStorage.setItem('botik_shop', JSON.stringify(data.shop));
    localStorage.setItem('botik_pwd', password);
    setShop(data.shop);
    return data;
  };

  const logout = () => {
    localStorage.removeItem('botik_token');
    localStorage.removeItem('botik_shop');
    localStorage.removeItem('botik_pwd');
    setShop(null);
    navigate('/login');
  };

  // Update shop data in context (e.g. after settings save)
  const updateShop = (updates) => {
    const updated = { ...shop, ...updates };
    setShop(updated);
    localStorage.setItem('botik_shop', JSON.stringify(updated));
  };

  return (
    <AuthContext.Provider value={{
      shop,
      isAuthenticated: !!shop,
      loading,
      login,
      logout,
      updateShop,
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};
