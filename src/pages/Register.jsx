import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Leaf, Check } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const C = { primary:'#2E7D32', light:'#E8F5E9', text:'#1B1B1B', muted:'#6B7280', border:'#E8E8E0' };
const F = { h:"'Playfair Display',serif", b:"'DM Sans',sans-serif" };

const PERKS = ['Carbon impact tracked per order','Exclusive eco-member discounts','Sustainability badges & rewards','Free eco packaging on every order'];

export default function Register() {
  const { register, loading, error, setError } = useAuth();
  const navigate = useNavigate();
  const [name,     setName]     = useState('');
  const [email,    setEmail]    = useState('');
  const [password, setPassword] = useState('');
  const [showPw,   setShowPw]   = useState(false);
  const [agreed,   setAgreed]   = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!agreed) { setError('Please agree to the terms.'); return; }
    setError('');
    const ok = await register(name, email, password);
    if (ok) navigate('/dashboard');
  };

  const strength = password.length === 0 ? 0 : password.length < 6 ? 1 : password.length < 10 ? 2 : 3;
  const strengthColors = ['#E0E0E0','#EF5350','#F57F17','#2E7D32'];
  const strengthLabels = ['','Weak','Fair','Strong'];

  return (
    <div style={{ width: '100%', maxWidth: 460 }}>
      <div style={{ background: '#fff', borderRadius: 24, padding: '36px 32px', boxShadow: '0 8px 40px rgba(46,125,50,0.1)', border: `1.5px solid ${C.border}` }}>
        {/* Header */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: 24, gap: 10 }}>
          <div style={{ width: 52, height: 52, borderRadius: 16, background: C.primary, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Leaf size={26} color="#fff" />
          </div>
          <div style={{ textAlign: 'center' }}>
            <h1 style={{ fontFamily: F.h, fontWeight: 800, fontSize: 26, color: C.text, margin: 0 }}>Join EcoBuy</h1>
            <p style={{ fontFamily: F.b, fontSize: 13, color: C.muted, margin: '4px 0 0' }}>Create your sustainable shopping account</p>
          </div>
        </div>

        {/* Perks */}
        <div style={{ background: C.light, borderRadius: 12, padding: '12px 14px', marginBottom: 20 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px 10px' }}>
            {PERKS.map(p => (
              <div key={p} style={{ display: 'flex', alignItems: 'flex-start', gap: 5 }}>
                <Check size={11} color={C.primary} style={{ marginTop: 2, flexShrink: 0 }} />
                <span style={{ fontFamily: F.b, fontSize: 10, color: C.primary, lineHeight: 1.4 }}>{p}</span>
              </div>
            ))}
          </div>
        </div>

        {error && (
          <div style={{ background: '#FFEBEE', borderRadius: 10, padding: '9px 14px', marginBottom: 14 }}>
            <p style={{ fontFamily: F.b, fontSize: 12, color: '#C62828', margin: 0 }}>⚠️ {error}</p>
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 13 }}>
          <div>
            <label style={{ fontFamily: F.b, fontSize: 12, fontWeight: 600, color: C.text, display: 'block', marginBottom: 5 }}>Full Name</label>
            <input type="text" value={name} onChange={e=>setName(e.target.value)} required placeholder="Your name" className="eco-input" style={{ width: '100%', padding: '11px 14px', fontSize: 14 }} />
          </div>
          <div>
            <label style={{ fontFamily: F.b, fontSize: 12, fontWeight: 600, color: C.text, display: 'block', marginBottom: 5 }}>Email Address</label>
            <input type="email" value={email} onChange={e=>setEmail(e.target.value)} required placeholder="you@example.com" className="eco-input" style={{ width: '100%', padding: '11px 14px', fontSize: 14 }} />
          </div>
          <div>
            <label style={{ fontFamily: F.b, fontSize: 12, fontWeight: 600, color: C.text, display: 'block', marginBottom: 5 }}>Password</label>
            <div style={{ position: 'relative' }}>
              <input type={showPw?'text':'password'} value={password} onChange={e=>setPassword(e.target.value)} required placeholder="Min. 6 characters" className="eco-input" style={{ width: '100%', padding: '11px 40px 11px 14px', fontSize: 14 }} />
              <button type="button" onClick={()=>setShowPw(v=>!v)} style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: C.muted }}>
                {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
            {password.length > 0 && (
              <div style={{ display: 'flex', gap: 4, marginTop: 8, alignItems: 'center' }}>
                {[1,2,3].map(l=><div key={l} style={{ flex:1, height:3, borderRadius:99, background:strength>=l?strengthColors[strength]:'#E0E0E0', transition:'background 0.2s' }} />)}
                <span style={{ fontFamily: F.b, fontSize: 10, color: strengthColors[strength], fontWeight: 600, minWidth: 36 }}>{strengthLabels[strength]}</span>
              </div>
            )}
          </div>

          <label style={{ display: 'flex', alignItems: 'flex-start', gap: 8, cursor: 'pointer' }}>
            <div onClick={()=>setAgreed(v=>!v)} style={{ width: 16, height: 16, borderRadius: 4, border: `2px solid ${agreed?C.primary:'#CCC'}`, background: agreed?C.primary:'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: 1, transition: 'all 0.15s' }}>
              {agreed && <Check size={10} color="#fff" strokeWidth={3} />}
            </div>
            <span style={{ fontFamily: F.b, fontSize: 11, color: C.muted, lineHeight: 1.5 }}>
              I agree to the <a href="#" style={{ color: C.primary, textDecoration: 'none' }}>Terms of Service</a> and <a href="#" style={{ color: C.primary, textDecoration: 'none' }}>Privacy Policy</a>
            </span>
          </label>

          <button type="submit" disabled={loading||!agreed} style={{ width: '100%', padding: '13px', background: loading||!agreed?'#A5D6A7':C.primary, color: '#fff', border: 'none', borderRadius: 12, cursor: loading||!agreed?'not-allowed':'pointer', fontFamily: F.b, fontSize: 14, fontWeight: 700, marginTop: 4 }}>
            {loading ? '🌿 Creating account…' : 'Create Account →'}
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

        <p style={{ fontFamily: F.b, fontSize: 13, color: C.muted, textAlign: 'center', marginTop: 18 }}>
          Already have an account? <Link to="/login" style={{ color: C.primary, fontWeight: 600, textDecoration: 'none' }}>Sign in</Link>
        </p>
      </div>
    </div>
  );
}
