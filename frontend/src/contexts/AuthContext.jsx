import { createContext, useState, useEffect, useCallback } from 'react';
import { loginUser, registerUser, logoutUser, fetchCurrentUser } from '../services/authService.js';

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  const loadUser = useCallback(async () => {
    const token = localStorage.getItem('aic_token');
    if (!token) {
      setIsLoading(false);
      return;
    }

    try {
      const currentUser = await fetchCurrentUser();
      setUser(currentUser);
    } catch (error) {
      localStorage.removeItem('aic_token');
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadUser();
  }, [loadUser]);

  const login = async (credentials) => {
    const { user: loggedInUser, token } = await loginUser(credentials);
    localStorage.setItem('aic_token', token);
    setUser(loggedInUser);
    return loggedInUser;
  };

  const register = async (payload) => {
    const { user: newUser, token } = await registerUser(payload);
    localStorage.setItem('aic_token', token);
    setUser(newUser);
    return newUser;
  };

  const logout = async () => {
    try {
      await logoutUser();
    } finally {
      localStorage.removeItem('aic_token');
      setUser(null);
    }
  };

  const updateUserInContext = (updatedUser) => {
    setUser((prev) => ({ ...prev, ...updatedUser }));
  };

  return (
    <AuthContext.Provider
      value={{ user, isLoading, isAuthenticated: Boolean(user), login, register, logout, updateUserInContext }}
    >
      {children}
    </AuthContext.Provider>
  );
};
