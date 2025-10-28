/**
 * Auth Context
 *
 * Provides authentication state and methods throughout the app
 */

'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { AuthService } from '../services/auth.service';

interface AuthContextType {
  isAuthenticated: boolean;
  isLoading: boolean;
  login: () => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check if user is authenticated on mount
    const checkAuth = () => {
      const authenticated = AuthService.isAuthenticated();
      setIsAuthenticated(authenticated);
      setIsLoading(false);
    };

    // Handle OAuth callback if present
    const result = AuthService.handleOAuthCallback();
    if (result.success) {
      setIsAuthenticated(true);
    } else if (result.error && result.error !== 'No token in URL') {
      console.error('OAuth error:', result.error);
    }

    checkAuth();
  }, []);

  const login = () => {
    AuthService.startGoogleAuth();
  };

  const logout = async () => {
    await AuthService.logout();
    setIsAuthenticated(false);
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, isLoading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
