import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { loginUser, registerUser } from '../services/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(localStorage.getItem('gb_token') || '');
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem('gb_user');
    try {
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  });
  const [loading, setLoading] = useState(false);

  const logout = React.useCallback(() => {
    setToken('');
    setUser(null);
    localStorage.removeItem('gb_token');
    localStorage.removeItem('gb_user');
  }, []);

  useEffect(() => {
    const handleUnauthorized = () => {
      logout();
    };

    window.addEventListener('gb:unauthorized', handleUnauthorized);
    return () => {
      window.removeEventListener('gb:unauthorized', handleUnauthorized);
    };
  }, [logout]);

  const login = async (credentials) => {
    setLoading(true);
    try {
      const data = await loginUser(credentials);
      setToken(data.token);
      setUser(data.user);
      localStorage.setItem('gb_token', data.token);
      localStorage.setItem('gb_user', JSON.stringify(data.user));
      return data;
    } finally {
      setLoading(false);
    }
  };

  const register = async (payload) => {
    setLoading(true);
    try {
      return await registerUser(payload);
    } finally {
      setLoading(false);
    }
  };

  const value = useMemo(
    () => ({
      token,
      user,
      loading,
      isAuthenticated: Boolean(token && user),
      login,
      register,
      logout,
    }),
    [token, user, loading, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}
