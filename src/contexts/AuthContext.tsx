import React, { createContext, useContext, useState, useEffect } from 'react';
import type { AuthContextType, UserInfo, LoginResponse } from '../types';
import apiService from '../services/apiService';
import {
  parseSessionState,
  getStoredUser,
  getStoredToken,
  setStoredUser,
  setStoredToken,
  setStoredCompanyId,
  clearSessionStorage,
} from '../utils/sessionStateParser';

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserInfo | null>(getStoredUser());
  const [token, setToken] = useState<string | null>(getStoredToken());

  useEffect(() => {
    // Initialize from localStorage on mount
    const storedUser = getStoredUser();
    const storedToken = getStoredToken();
    
    if (storedUser && storedToken) {
      setUser(storedUser);
      setToken(storedToken);
    }
  }, []);

  const login = async (companyId: string, email: string, password: string) => {
    try {
      const response: LoginResponse = await apiService.authenticate({
        companyId,
        emailAddress: email,
        password,
      });

      // Check if authentication was successful
      if (response.code !== 101 || !response.token) {
        throw new Error(response.details || 'Authentication failed');
      }

      // Parse and store session state
      if (response.sessionState) {
        const decodedState = parseSessionState(response.sessionState);
        localStorage.setItem('sessionState', JSON.stringify(decodedState));
      }

      // Create user info object
      const userInfo: UserInfo = {
        companyId: response.companyId,
        companyName: response.companyName || '',
        firstName: response.firstName || '',
        lastName: response.lastName || '',
        emailAddress: response.emailAddress || '',
        contactNumber: response.contactNumber || '',
        userName: response.userName || '',
        adminUserId: response.adminUserId,
        token: response.token,
      };

      // Store in state and localStorage
      setUser(userInfo);
      setToken(response.token);
      setStoredUser(userInfo);
      setStoredToken(response.token);
      setStoredCompanyId(companyId);
    } catch (error) {
      console.error('Login failed:', error);
      throw error;
    }
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    clearSessionStorage();
  };

  const updateCompanyId = (newCompanyId: string) => {
    setStoredCompanyId(newCompanyId);
  };

  const value: AuthContextType = {
    user,
    token,
    isAuthenticated: !!user && !!token,
    login,
    logout,
    updateCompanyId,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

/**
 * Hook to use the auth context
 */
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
