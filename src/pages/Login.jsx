import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Eye, EyeOff, Leaf } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

const C = { primary:'#2E7D32', light:'#E8F5E9', text:'#1B1B1B', muted:'#6B7280', border:'#E8E8E0', bg:'#F8F7F2' };
const F = { h:"'Playfair Display',serif", b:"'DM Sans',sans-serif" };

export default function Login() {
  const { login, loading, error, setError } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const location = useLocation();
  const [email,    setEmail]    = useState('');
  const [password, setPassword] = useState('');
  const [showPw,   setShowPw]   = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    const ok = await login(email, password);
    if (ok) {
      showToast('Welcome back! You are now signed in. 🌿');
      navigate(location.state?.from || '/dashboard', { replace: true });
    }
  };

  return (
    <div style={{ width: '100%', maxWidth: 420 }}>
      {/* Card */}
      <div style={{ background: '#fff', borderRadius: 24, padding: '36px 32px', boxShadow: '0 8px 40px rgba(46,125,50,0.1)', border: `1.5px solid ${C.border}` }}>

        {/* Icon */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: 28, gap: 10 }}>
          <div style={{ width: 52, height: 52, borderRadius: 16, background: C.primary, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Leaf size={26} color="#fff" />
          </div>
          <div style={{ textAlign: 'center' }}>
            <h1 style={{ fontFamily: F.h, fontWeight: 800, fontSize: 26, color: C.text, margin: 0 }}>Welcome Back</h1>
            <p style={{ fontFamily: F.b, fontSize: 13, color: C.muted, margin: '4px 0 0' }}>Sign in to your EcoBuy account</p>
          </div>
        </div>

        {/* API hint */}
        <div style={{ background: C.light, borderRadius: 10, padding: '9px 14px', marginBottom: 22, display: 'flex', gap: 8, alignItems: 'center' }}>
          <span style={{ fontSize: 14 }}>💡</span>
          <p style={{ fontFamily: F.b, fontSize: 11, color: C.primary, margin: 0 }}>Use an account created from the register page.</p>
        </div>

        {error && (
          <div style={{ background: '#FFEBEE', borderRadius: 10, padding: '9px 14px', marginBottom: 16 }}>
            <p style={{ fontFamily: F.b, fontSize: 12, color: '#C62828', margin: 0 }}>⚠️ {error}</p>
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div>
            <label style={{ fontFamily: F.b, fontSize: 12, fontWeight: 600, color: C.text, display: 'block', marginBottom: 5 }}>Email Address</label>
            <input type="email" value={email} onChange={e=>setEmail(e.target.value)} required placeholder="you@example.com" className="eco-input"
              style={{ width: '100%', padding: '11px 14px', fontSize: 14 }} />
          </div>
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5 }}>
              <label style={{ fontFamily: F.b, fontSize: 12, fontWeight: 600, color: C.text }}>Password</label>
              <a href="#" style={{ fontFamily: F.b, fontSize: 11, color: C.primary, textDecoration: 'none' }}>Forgot password?</a>
            </div>
            <div style={{ position: 'relative' }}>
              <input type={showPw?'text':'password'} value={password} onChange={e=>setPassword(e.target.value)} required placeholder="••••••••" className="eco-input"
                style={{ width: '100%', padding: '11px 40px 11px 14px', fontSize: 14 }} />
              <button type="button" onClick={()=>setShowPw(v=>!v)} style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: C.muted }}>
                {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          <button type="submit" disabled={loading} style={{ width: '100%', padding: '13px', background: loading?'#A5D6A7':C.primary, color: '#fff', border: 'none', borderRadius: 12, cursor: loading?'not-allowed':'pointer', fontFamily: F.b, fontSize: 14, fontWeight: 700, transition: 'all 0.2s', marginTop: 4 }}>
            {loading ? '🌿 Signing in…' : 'Sign In →'}
          </button>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ flex: 1, height: 1, background: C.border }} />
            <span style={{ fontFamily: F.b, fontSize: 11, color: C.muted }}>or</span>
            <div style={{ flex: 1, height: 1, background: C.border }} />
          </div>

          <button type="button" style={{ width: '100%', padding: '11px', background: '#fff', color: C.text, border: `1.5px solid ${C.border}`, borderRadius: 12, cursor: 'pointer', fontFamily: F.b, fontSize: 13, fontWeight: 600, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
            <span style={{ fontSize: 16 }}>🔵</span> Continue with Google
          </button>
        </form>

        <p style={{ fontFamily: F.b, fontSize: 13, color: C.muted, textAlign: 'center', marginTop: 20 }}>
          Don't have an account? <Link to="/register" style={{ color: C.primary, fontWeight: 600, textDecoration: 'none' }}>Sign up</Link>
        </p>
      </div>
    </div>
  );
}
