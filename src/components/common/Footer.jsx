import { Link } from 'react-router-dom';
import { Leaf, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

const COLS = [
  { title: 'Shop',    links: [{ label:'All Products', path:'/shop' }, { label:'New Arrivals', path:'/shop' }, { label:'Best Sellers', path:'/shop' }, { label:'Eco Deals', path:'/shop' }] },
  { title: 'Company', links: [{ label:'About Us', path:'/' }, { label:'Our Impact', path:'/' }, { label:'Careers', path:'/' }, { label:'Blog', path:'/' }] },
  { title: 'Support', links: [{ label:'Help Center', path:'/' }, { label:'Shipping', path:'/' }, { label:'Returns', path:'/' }, { label:'Contact Us', path:'/' }] },
];

const SOCIALS = [Facebook, Twitter, Instagram, Linkedin];

export default function Footer() {
  return (
    <footer style={{ background: '#141A14', paddingTop: 52 }}>
      <div className="page-section">
        <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr 1fr 1fr', gap: 40, paddingBottom: 40, borderBottom: '1px solid #2a2a2a' }}>

          {/* Brand */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 8, textDecoration: 'none' }}>
              <div style={{ width: 32, height: 32, borderRadius: 9, background: '#2E7D32', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Leaf size={16} color="#fff" />
              </div>
              <span style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: 18, color: '#fff' }}>
                Eco<span style={{ color: '#66BB6A' }}>Buy</span>
              </span>
            </Link>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: '#666', lineHeight: 1.65 }}>
              Making sustainable living easy and accessible for everyone. Shop green, live clean.
            </p>
            <div style={{ display: 'flex', gap: 8 }}>
              {SOCIALS.map((Icon, i) => (
                <button key={i} style={{ width: 34, height: 34, borderRadius: '50%', background: '#222', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'background 0.15s' }}
                  onMouseEnter={e => e.currentTarget.style.background = '#2E7D32'}
                  onMouseLeave={e => e.currentTarget.style.background = '#222'}>
                  <Icon size={14} color="#888" />
                </button>
              ))}
            </div>
            {/* Newsletter */}
            <div style={{ marginTop: 4 }}>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, fontWeight: 600, color: '#aaa', marginBottom: 8, textTransform: 'uppercase', letterSpacing: 1 }}>Stay Green</p>
              <div style={{ display: 'flex', gap: 6 }}>
                <input placeholder="your@email.com" style={{ flex: 1, padding: '8px 12px', borderRadius: 8, border: 'none', background: '#222', color: '#fff', fontFamily: "'DM Sans', sans-serif", fontSize: 12, outline: 'none' }} />
                <button style={{ padding: '8px 14px', background: '#2E7D32', color: '#fff', border: 'none', borderRadius: 8, cursor: 'pointer', fontFamily: "'DM Sans', sans-serif", fontSize: 11, fontWeight: 600, whiteSpace: 'nowrap' }}>
                  Subscribe
                </button>
              </div>
            </div>
          </div>

          {/* Link columns */}
          {COLS.map(col => (
            <div key={col.title} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 700, fontSize: 11, color: '#fff', textTransform: 'uppercase', letterSpacing: 1.5 }}>
                {col.title}
              </p>
              {col.links.map(l => (
                <Link key={l.label} to={l.path} style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: '#666', textDecoration: 'none', transition: 'color 0.15s' }}
                  onMouseEnter={e => e.currentTarget.style.color = '#66BB6A'}
                  onMouseLeave={e => e.currentTarget.style.color = '#666'}>
                  {l.label}
                </Link>
              ))}
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div style={{ padding: '18px 0', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10 }}>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: '#444' }}>
            © 2025 EcoBuy. All rights reserved. 🌿
          </p>
          <div style={{ display: 'flex', gap: 18 }}>
            {['Privacy Policy', 'Terms & Conditions', 'Cookie Settings'].map(l => (
              <a key={l} href="#" style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: '#444', textDecoration: 'none' }}
                onMouseEnter={e => e.target.style.color = '#66BB6A'}
                onMouseLeave={e => e.target.style.color = '#444'}>
                {l}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
