import { Outlet, Link } from 'react-router-dom';
import { Leaf } from 'lucide-react';

export default function AuthLayout() {
  return (
    <div style={{ minHeight: '100vh', background: '#F8F7F2', display: 'flex', flexDirection: 'column' }}>
      {/* Minimal header */}
      <header style={{ padding: '16px 24px', borderBottom: '1px solid #E8E8E0', background: 'rgba(248,247,242,0.95)', backdropFilter: 'blur(12px)' }}>
        <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, textDecoration: 'none' }}>
          <div style={{ width: 30, height: 30, borderRadius: 8, background: '#2E7D32', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Leaf size={15} color="#fff" />
          </div>
          <span style={{ fontFamily: "'Playfair Display', serif", fontWeight: 800, fontSize: 17, color: '#1B1B1B' }}>
            Eco<span style={{ color: '#2E7D32' }}>Cart</span>
          </span>
        </Link>
      </header>

      <main style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '32px 16px' }}>
        <Outlet />
      </main>

      <footer style={{ padding: '16px 24px', textAlign: 'center', borderTop: '1px solid #E8E8E0' }}>
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: '#6B7280' }}>
          © 2025 EcoBuy · <a href="#" style={{ color: '#2E7D32', textDecoration: 'none' }}>Privacy</a> · <a href="#" style={{ color: '#2E7D32', textDecoration: 'none' }}>Terms</a>
        </p>
      </footer>
    </div>
  );
}
