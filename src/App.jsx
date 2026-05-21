import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { AuthProvider } from './context/AuthContext';
import { useAuth } from './context/AuthContext';
import { ToastProvider } from './context/ToastContext';

import MainLayout  from './layouts/MainLayout';
import AuthLayout  from './layouts/AuthLayout';

import Home           from './pages/Home';
import Shop           from './pages/Shop';
import ProductDetails from './pages/ProductDetails';
import Cart           from './pages/Cart';
import Checkout       from './pages/Checkout';
import Dashboard      from './pages/Dashboard';
import Login          from './pages/Login';
import Register       from './pages/Register';

function ProtectedRoute({ children }) {
  const { user } = useAuth();
  const location = useLocation();
  if (!user) return <Navigate to="/login" state={{ from: location.pathname }} replace />;
  return children;
}

export default function App() {
  return (
    <BrowserRouter>
      <ToastProvider>
      <CartProvider>
        <AuthProvider>
          <Routes>

            {/* Main layout — with Navbar + Footer */}
            <Route element={<MainLayout />}>
              <Route path="/"            element={<Home />} />
              <Route path="/shop"        element={<Shop />} />
              <Route path="/product/:id" element={<ProductDetails />} />
              <Route path="/cart"        element={<ProtectedRoute><Cart /></ProtectedRoute>} />
              <Route path="/checkout"    element={<ProtectedRoute><Checkout /></ProtectedRoute>} />
              <Route path="/dashboard"   element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
            </Route>

            {/* Auth layout — minimal header only */}
            <Route element={<AuthLayout />}>
              <Route path="/login"    element={<Login />} />
              <Route path="/register" element={<Register />} />
            </Route>

            {/* 404 fallback */}
            <Route path="*" element={
              <div style={{ display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', minHeight:'100vh', gap:16, fontFamily:"'DM Sans',sans-serif", textAlign:'center', padding:24 }}>
                <span style={{ fontSize:72 }}>🌿</span>
                <h1 style={{ fontFamily:"'Playfair Display',serif", fontSize:32, color:'#1B1B1B' }}>Page not found</h1>
                <p style={{ fontSize:15, color:'#6B7280' }}>This page doesn't exist. Let's get you back on track.</p>
                <a href="/" style={{ padding:'12px 24px', background:'#2E7D32', color:'#fff', borderRadius:99, textDecoration:'none', fontWeight:700, fontSize:14 }}>
                  Go Home
                </a>
              </div>
            } />

          </Routes>
        </AuthProvider>
      </CartProvider>
      </ToastProvider>
    </BrowserRouter>
  );
}
