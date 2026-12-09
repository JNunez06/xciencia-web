import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  getAuthToken,
  getStoredUser,
  loginAdmin,
  logoutUser,
  fetchCurrentUserProfile
} from '../services/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => getStoredUser());
  const [token, setToken] = useState(() => getAuthToken());
  const [isLoading, setIsLoading] = useState(true);
  const [authError, setAuthError] = useState(null);

  // Validate session on app initialization
  useEffect(() => {
    async function verifySession() {
      const storedToken = getAuthToken();
      if (!storedToken) {
        setIsLoading(false);
        return;
      }

      try {
        const profile = await fetchCurrentUserProfile();
        if (profile && profile.role === 'ADMIN') {
          setUser({
            userId: profile.id,
            username: profile.username,
            fullName: profile.fullName,
            email: profile.email,
            role: profile.role
          });
          setToken(storedToken);
        } else {
          // If not admin, logout
          await logoutUser();
          setUser(null);
          setToken(null);
        }
      } catch (err) {
        console.warn('Session verification failed, resetting auth state:', err.message);
        await logoutUser();
        setUser(null);
        setToken(null);
      } finally {
        setIsLoading(false);
      }
    }

    verifySession();
  }, []);

  const login = async (username, password) => {
    setAuthError(null);
    try {
      const data = await loginAdmin({ username, password });
      setUser({
        userId: data.userId,
        username: data.username,
        fullName: data.fullName,
        email: data.email,
        role: data.role
      });
      setToken(data.token);
      return data;
    } catch (err) {
      setAuthError(err.message || 'Error al iniciar sesión');
      throw err;
    }
  };

  const logout = async () => {
    await logoutUser();
    setUser(null);
    setToken(null);
    setAuthError(null);
  };

  const isAdmin = user?.role === 'ADMIN';
  const isAuthenticated = !!token && !!user;

  const value = {
    user,
    token,
    isAdmin,
    isAuthenticated,
    isLoading,
    authError,
    setAuthError,
    login,
    logout
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
