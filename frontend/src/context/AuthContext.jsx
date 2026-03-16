import React, { createContext, useContext, useState, useEffect } from 'react';
import * as authAPI from '../api/client';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [restaurant, setRestaurant] = useState(null);
  const [loading, setLoading] = useState(true);
  const [token, setToken] = useState(localStorage.getItem('token'));

  useEffect(() => {
    if (token) {
      fetchProfile();
    } else {
      setLoading(false);
    }
  }, [token]);

  const fetchProfile = async () => {
    try {
      const response = await authAPI.authAPI.getProfile();
      setRestaurant(response.data);
    } catch (error) {
      console.error('Failed to fetch profile:', error);
      logout();
    } finally {
      setLoading(false);
    }
  };

  const login = async (email, password) => {
    const response = await authAPI.authAPI.login({ email, password });
    const { token: newToken, ...restaurantData } = response.data;
    localStorage.setItem('token', newToken);
    setToken(newToken);
    setRestaurant(restaurantData);
    return response.data;
  };

  const register = async (data) => {
    const response = await authAPI.authAPI.register(data);
    const { token: newToken, ...restaurantData } = response.data;
    localStorage.setItem('token', newToken);
    setToken(newToken);
    setRestaurant(restaurantData);
    return response.data;
  };

  const logout = () => {
    localStorage.removeItem('token');
    setToken(null);
    setRestaurant(null);
  };

  const updateProfile = async (data) => {
    const response = await authAPI.authAPI.updateProfile(data);
    setRestaurant(response.data);
    return response.data;
  };

  return (
    <AuthContext.Provider
      value={{ restaurant, loading, token, login, register, logout, updateProfile }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};
