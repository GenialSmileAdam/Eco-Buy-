import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ShoppingCart, Search, User, Menu, X, Leaf, Heart } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { NAV_LINKS } from '../../utils/constants';

export default function Navbar() {
  const { itemCount }    = useCart();
  const { user, logout } = useAuth();
  const { showToast }    = useToast();

  const handleLogout = () => {
    logout();
    showToast('You have been signed out. See you soon!', 'info');
    navigate('/');
  };
  const location         = useLocation();
  const navigate         = useNavigate();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled,   setScrolled]   = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [userMenu,   setUserMenu]   = useState(false);
  const [searchVal,  setSearchVal]  = useState('');

  // Hide/show border on scroll
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);

  // Close menus when route changes
  useEffect(() => {
    setMobileOpen(false);
    setUserMenu(false);
  }, [location]);

  // Handle nav link click — supports both routes and anchor scrolling
  const handleNavClick = (e, path) => {
    if (path.includes('#')) {
      e.preventDefault();
      const [routePart, anchorPart] = path.split('#');
      const targetRoute = routePart || '/';

      if (location.pathname === targetRoute || routePart === '') {
        // Already on the right page — just scroll
        document.getElementById(anchorPart)?.scrollIntoView({ behavior: 'smooth' });
      } else {
        // Navigate to the page first, then scroll after a short delay
        navigate(targetRoute);
        setTimeout(() => {
          document.getElementById(anchorPart)?.scrollIntoView({ behavior: 'smooth' });
        }, 300);
      }
    }
  };

  const isActive = (path) => {
    const route = path.split('#')[0] || '/';
    return location.pathname === route;
  };

  return (
    <nav style={{
      position: 'sticky', top: 0, zIndex: 200,
      background: scrolled ? 'rgba(248,247,242,0.97)' : 'rgba(248,247,242,0.85)',
      backdropFilter: 'blur(20px)',
      borderBottom: `1px solid ${scrolled ? '#E8E8E0' : 'transparent'}`,
      transition: 'all 0.3s',
    }}>
      <div className="page-section" style={{ height: 64, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}>

        {/* ── Logo ── */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 8, textDecoration: 'none', flexShrink: 0 }}>
          <div style={{ width: 34, height: 34, borderRadius: 10, background: '#2E7D32', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Leaf size={17} color="#fff" />
          </div>
          <span style={{ fontFamily: "'Playfair Display', serif", fontWeight: 800, fontSize: 19, color: '#1B1B1B' }}>
            Eco<span style={{ color: '#2E7D32' }}>Buy</span>
          </span>
        </Link>

        {/* ── Desktop Nav Links ── */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 28 }}
          className="hide-mobile">
          {NAV_LINKS.map(link => (
            <Link
              key={link.label}
              to={link.path}
              onClick={(e) => handleNavClick(e, link.path)}
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: 14,
                fontWeight: 500,
                color: isActive(link.path) ? '#2E7D32' : '#555',
                textDecoration: 'none',
                borderBottom: isActive(link.path) ? '2px solid #2E7D32' : '2px solid transparent',
                paddingBottom: 2,
                transition: 'color 0.15s',
              }}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* ── Action Icons ── */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>

          {/* Search toggle */}
          <button
            onClick={() => setSearchOpen(v => !v)}
            style={{ width: 36, height: 36, borderRadius: '50%', border: 'none', background: 'transparent', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#555' }}
          >
            <Search size={18} />
          </button>

          {/* Wishlist / Favourites */}
          <Link to="/dashboard" style={{ width: 36, height: 36, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#555', textDecoration: 'none' }}>
            <Heart size={18} />
          </Link>

          {/* Cart with badge */}
          <Link to="/cart" style={{ position: 'relative', width: 36, height: 36, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#555', textDecoration: 'none' }}>
            <ShoppingCart size={18} />
            {itemCount > 0 && (
              <span style={{ position: 'absolute', top: 2, right: 2, width: 16, height: 16, background: '#2E7D32', borderRadius: '50%', color: '#fff', fontSize: 9, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'DM Sans', sans-serif" }}>
                {itemCount > 9 ? '9+' : itemCount}
              </span>
            )}
          </Link>

          {/* User menu */}
          <div style={{ position: 'relative' }}>
            <button
              onClick={() => setUserMenu(v => !v)}
              style={{ width: 36, height: 36, borderRadius: '50%', border: 'none', background: user ? '#E8F5E9' : 'transparent', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: user ? '#2E7D32' : '#555', fontFamily: "'DM Sans', sans-serif", fontWeight: 700, fontSize: 14 }}
            >
              {user ? user.avatar : <User size={18} />}
            </button>

            {userMenu && (
              <div style={{ position: 'absolute', top: 'calc(100% + 8px)', right: 0, background: '#fff', borderRadius: 14, boxShadow: '0 8px 32px rgba(0,0,0,0.12)', border: '1px solid #E8E8E0', padding: 8, minWidth: 180, zIndex: 300 }}>
                {user ? (
                  <>
                    <div style={{ padding: '8px 12px', borderBottom: '1px solid #F0F0E8', marginBottom: 6 }}>
                      <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 700, fontSize: 13, color: '#1B1B1B', margin: 0 }}>{user.name}</p>
                      <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: '#6B7280', margin: 0 }}>{user.email}</p>
                    </div>
                    <Link to="/dashboard" style={{ display: 'block', padding: '8px 12px', borderRadius: 8, fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: '#444', textDecoration: 'none' }}>Dashboard</Link>
                    <Link to="/dashboard" style={{ display: 'block', padding: '8px 12px', borderRadius: 8, fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: '#444', textDecoration: 'none' }}>My Orders</Link>
                    <button onClick={handleLogout} style={{ display: 'block', width: '100%', textAlign: 'left', padding: '8px 12px', borderRadius: 8, border: 'none', background: 'transparent', fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: '#EF5350', cursor: 'pointer' }}>
                      Logout
                    </button>
                  </>
                ) : (
                  <>
                    <Link to="/login"    style={{ display: 'block', padding: '8px 12px', borderRadius: 8, fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: '#444', textDecoration: 'none' }}>Login</Link>
                    <Link to="/register" style={{ display: 'block', padding: '8px 12px', borderRadius: 8, fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: '#2E7D32', fontWeight: 600, textDecoration: 'none' }}>Create Account</Link>
                  </>
                )}
              </div>
            )}
          </div>

          {/* Mobile hamburger (only visible on small screens) */}
          <button
            onClick={() => setMobileOpen(v => !v)}
            className="hide-desktop"
            style={{ width: 36, height: 36, border: 'none', background: 'transparent', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* ── Search Bar (shown when search icon clicked) ── */}
      {searchOpen && (
        <div style={{ background: '#fff', borderTop: '1px solid #E8E8E0', padding: '12px 24px' }}>
          <div style={{ maxWidth: 600, margin: '0 auto', position: 'relative' }}>
            <Search size={15} color="#6B7280" style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
            <input
              autoFocus
              value={searchVal}
              onChange={e => setSearchVal(e.target.value)}
              onKeyDown={e => {
                if (e.key === 'Enter' && searchVal.trim()) {
                  navigate(`/shop`, { state: { searchQuery: searchVal.trim() } });
                  setSearchOpen(false);
                  setSearchVal('');
                }
                if (e.key === 'Escape') setSearchOpen(false);
              }}
              placeholder="Search eco products… (press Enter)"
              className="eco-input"
              style={{ width: '100%', padding: '10px 12px 10px 36px', fontSize: 14 }}
            />
          </div>
        </div>
      )}

      {/* ── Mobile Menu (slide-down when hamburger clicked) ── */}
      {mobileOpen && (
        <div style={{ background: '#F8F7F2', borderTop: '1px solid #E8E8E0', padding: '12px 20px 20px' }}>
          {NAV_LINKS.map(link => (
            <Link
              key={link.label}
              to={link.path}
              onClick={(e) => { handleNavClick(e, link.path); setMobileOpen(false); }}
              style={{ display: 'block', padding: '12px 0', fontFamily: "'DM Sans', sans-serif", fontSize: 15, fontWeight: 500, color: '#333', textDecoration: 'none', borderBottom: '1px solid #E8E8E0' }}
            >
              {link.label}
            </Link>
          ))}
          <div style={{ display: 'flex', gap: 10, marginTop: 14 }}>
            <Link to="/login" style={{ flex: 1, textAlign: 'center', padding: '10px', border: '1.5px solid #2E7D32', borderRadius: 99, fontFamily: "'DM Sans', sans-serif", fontSize: 13, fontWeight: 600, color: '#2E7D32', textDecoration: 'none' }}>Login</Link>
            <Link to="/shop"  style={{ flex: 1, textAlign: 'center', padding: '10px', background: '#2E7D32', borderRadius: 99, fontFamily: "'DM Sans', sans-serif", fontSize: 13, fontWeight: 600, color: '#fff', textDecoration: 'none' }}>Shop Now</Link>
          </div>
        </div>
      )}
    </nav>
  );
}
