import { createContext, useContext, useState, useEffect } from 'react';
import {
  USER_STORAGE_KEY,
  authApi,
  clearAuthSession,
  setAuthSession,
} from '../services/api';

const AuthContext = createContext(null);

// Demo user — pretends to be a real Nigerian account for the school project
const DEMO_USER = {
  name: 'Amara Obi',
  avatar: 'A',
  location: 'Lagos, Nigeria',
  memberSince: 'January 2024',
  totalCO2Saved: 18.6,
  totalOrders: 12,
  ecoBadges: 5,
  totalSpent: 87000, // in Naira
};

const enrichUser = (user) => ({
  ...DEMO_USER,
  ...user,
  avatar: user?.name?.[0]?.toUpperCase() || DEMO_USER.avatar,
});

export function AuthProvider({ children }) {
  // Load saved user from localStorage so login persists on page refresh
  const [user,    setUser]    = useState(() => {
    try { const s = localStorage.getItem(USER_STORAGE_KEY); return s ? enrichUser(JSON.parse(s)) : null; }
    catch { return null; }
  });
  const [loading, setLoading] = useState(false);
  const [error,   setError]   = useState('');

  // Save user to localStorage whenever it changes
  useEffect(() => {
    try {
      if (user) localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(user));
      else      clearAuthSession();
    } catch { /* ignore storage errors */ }
  }, [user]);

  const login = async (email, password) => {
    setLoading(true);
    setError('');
    try {
      const data = await authApi.login({ email, password });
      const nextUser = enrichUser(data.user);
      setAuthSession({ token: data.token, user: nextUser });
      setUser(nextUser);
      setLoading(false);
      return true;
    } catch (err) {
      setError(err.message || 'Unable to sign in.');
      setLoading(false);
      return false;
    }
  };

  const register = async (name, email, password) => {
    setLoading(true);
    setError('');
    try {
      const data = await authApi.register({ name, email, password });
      const nextUser = enrichUser(data.user);
      setAuthSession({ token: data.token, user: nextUser });
      setUser(nextUser);
      setLoading(false);
      return true;
    } catch (err) {
      setError(err.message || 'Unable to create account.');
      setLoading(false);
      return false;
    }
  };

  const logout = () => {
    clearAuthSession();
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, error, setError, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

// Custom hook — any component that needs auth info imports this
export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
};
