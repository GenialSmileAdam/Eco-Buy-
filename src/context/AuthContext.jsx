import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

// Demo user — pretends to be a real Nigerian account for the school project
const DEMO_USER = {
  id: 1,
  name: 'Amara Obi',
  email: 'amara@example.com',
  avatar: 'A',
  location: 'Lagos, Nigeria',
  memberSince: 'January 2024',
  totalCO2Saved: 18.6,
  totalOrders: 12,
  ecoBadges: 5,
  totalSpent: 87000, // in Naira
};

export function AuthProvider({ children }) {
  // Load saved user from localStorage so login persists on page refresh
  const [user,    setUser]    = useState(() => {
    try { const s = localStorage.getItem('ecobuy_user'); return s ? JSON.parse(s) : null; }
    catch { return null; }
  });
  const [loading, setLoading] = useState(false);
  const [error,   setError]   = useState('');

  // Save user to localStorage whenever it changes
  useEffect(() => {
    try {
      if (user) localStorage.setItem('ecobuy_user', JSON.stringify(user));
      else      localStorage.removeItem('ecobuy_user');
    } catch { /* ignore storage errors */ }
  }, [user]);

  // Simulate an API login call (any valid-looking email + 6+ char password works)
  const login = async (email, password) => {
    setLoading(true);
    setError('');
    await new Promise(r => setTimeout(r, 800)); // fake network delay
    if (email && password.length >= 6) {
      setUser({ ...DEMO_USER, email });
      setLoading(false);
      return true; // success
    }
    setError('Invalid credentials. Use any email + a password of 6+ characters.');
    setLoading(false);
    return false;
  };

  // Simulate account creation
  const register = async (name, email, password) => {
    setLoading(true);
    setError('');
    await new Promise(r => setTimeout(r, 900));
    if (name && email && password.length >= 6) {
      setUser({ ...DEMO_USER, name, email, avatar: name[0].toUpperCase() });
      setLoading(false);
      return true;
    }
    setError('Please fill all fields. Password must be at least 6 characters.');
    setLoading(false);
    return false;
  };

  const logout = () => setUser(null);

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
