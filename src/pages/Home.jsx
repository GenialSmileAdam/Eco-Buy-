import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, TrendingDown, Check, Globe, ChevronRight, Wind, Package, Heart, Recycle, ShieldCheck, BarChart2, Award, Users, RefreshCw, PackageCheck, Star } from 'lucide-react';
import ProductCard from '../components/product/ProductCard';
import { EcoScoreBadge } from '../components/common/EcoBadges';
import { PRODUCTS, TESTIMONIALS, SITE_STATS, HOW_IT_WORKS } from '../data/products';
import { CATEGORY_META, ECO_GRADES } from '../utils/constants';

// Colour / Font shortcuts used throughout this file
const C = { primary:'#2E7D32', dark:'#1B5E20', light:'#E8F5E9', accent:'#66BB6A', text:'#1B1B1B', muted:'#6B7280', border:'#E8E8E0', card:'#F0F0E8', bg:'#F8F7F2', white:'#FFFFFF' };
const F = { h:"'Playfair Display',serif", b:"'DM Sans',sans-serif" };

// Simple hook — fires when an element enters the viewport, triggers animations
function useInView(threshold = 0.12) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, visible];
}

// ── HERO SECTION ─────────────────────────────────────────────────────────────
function Hero() {
  return (
    <section style={{ background: C.bg, position: 'relative', overflow: 'hidden', paddingBottom: 0 }}>
      {/* Background decorative blobs */}
      <div style={{ position:'absolute', top:-80, right:-80, width:520, height:520, borderRadius:'50%', opacity:.14, background:'radial-gradient(circle, #66BB6A 0%, transparent 70%)', pointerEvents:'none' }} />
      <div style={{ position:'absolute', bottom:40, left:-60, width:360, height:360, borderRadius:'50%', opacity:.07, background:'radial-gradient(circle, #2E7D32 0%, transparent 70%)', pointerEvents:'none' }} />
      <div className="dot-grid" style={{ position:'absolute', inset:0, opacity:.18, pointerEvents:'none' }} />

      <div className="page-section" style={{ padding:'76px 24px 56px' }}>
        {/* Two-column grid: text left, visual right */}
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:48, alignItems:'center' }} className="responsive-2col">

          {/* Left: headline + CTAs */}
          <div style={{ display:'flex', flexDirection:'column', gap:20 }}>
            <div className="anim-fade-up delay-0" style={{ display:'inline-flex', alignItems:'center', gap:7, background:C.light, padding:'6px 14px', borderRadius:99, width:'fit-content' }}>
              <span style={{ fontSize:13 }}>🌿</span>
              <span style={{ fontFamily:F.b, fontSize:12, fontWeight:600, color:C.primary }}>Nigeria's Sustainable Shopping Platform</span>
            </div>

            <h1 className="anim-fade-up delay-1" style={{ fontFamily:F.h, fontWeight:900, fontSize:'clamp(32px,4.5vw,58px)', color:C.text, lineHeight:1.1 }}>
              Every Purchase<br />
              <span style={{ color:C.primary }}>Impacts</span> the<br />
              Planet.
            </h1>

            <p className="anim-fade-up delay-2" style={{ fontFamily:F.b, fontSize:16, color:C.muted, lineHeight:1.75, maxWidth:440 }}>
              Shop eco-friendly products and track your carbon impact with every order. Our carbon label system shows you exactly how green each choice is — proudly serving Nigeria.
            </p>

            <div className="anim-fade-up delay-3" style={{ display:'flex', gap:12, flexWrap:'wrap' }}>
              <Link to="/shop" className="btn-primary" style={{ padding:'13px 26px', fontSize:14, boxShadow:'0 4px 20px rgba(46,125,50,0.3)' }}>
                Shop Now <ArrowRight size={16} />
              </Link>
              <a href="#how-it-works" className="btn-outline" style={{ padding:'13px 26px', fontSize:14 }}>
                Learn More
              </a>
            </div>

            <div className="anim-fade-up delay-4" style={{ display:'flex', gap:20, flexWrap:'wrap' }}>
              {['100% Verified Eco', 'Carbon Tracked', 'Nationwide Delivery'].map(t => (
                <div key={t} style={{ display:'flex', alignItems:'center', gap:5 }}>
                  <Check size={13} color={C.primary} />
                  <span style={{ fontFamily:F.b, fontSize:12, color:'#666' }}>{t}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: decorative ring + floating info pills */}
          <div className="anim-fade-up delay-2" style={{ display:'flex', justifyContent:'center' }}>
            <div style={{ position:'relative', width:340, height:340 }}>
              {/* Center card */}
              <div style={{ position:'absolute', inset:56, borderRadius:28, background:C.white, boxShadow:'0 16px 48px rgba(46,125,50,0.15)', display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', gap:10, border:`2px solid ${C.light}`, zIndex:2 }}>
                <span style={{ fontSize:60 }}>🌿</span>
                <span style={{ fontFamily:F.b, fontWeight:700, fontSize:14, color:C.text }}>Eco Products</span>
                <EcoScoreBadge grade="A+" size="md" />
              </div>
              {/* Floating info pills */}
              <div style={{ position:'absolute', top:10, right:-10, background:C.white, borderRadius:14, padding:'8px 14px', boxShadow:'0 4px 20px rgba(0,0,0,0.1)', border:`1.5px solid ${C.light}`, display:'flex', alignItems:'center', gap:7, zIndex:3 }}>
                <span style={{ fontSize:14 }}>🌿</span>
                <span style={{ fontFamily:F.b, fontSize:12, fontWeight:600, color:C.primary }}>Carbon Tracked</span>
              </div>
              <div style={{ position:'absolute', bottom:30, left:-20, background:C.primary, borderRadius:14, padding:'8px 14px', boxShadow:'0 4px 20px rgba(46,125,50,0.3)', display:'flex', alignItems:'center', gap:7, zIndex:3 }}>
                <TrendingDown size={14} color="#fff" />
                <span style={{ fontFamily:F.b, fontSize:12, fontWeight:600, color:'#fff' }}>60% less CO₂</span>
              </div>
              {/* Spinning decorative rings */}
              <div className="spin-slow"     style={{ position:'absolute', inset:0,  borderRadius:'50%', border:`2px dashed ${C.accent}`, opacity:.4 }} />
              <div className="spin-slow-rev" style={{ position:'absolute', inset:18, borderRadius:'50%', border:`1.5px dashed ${C.light}`, opacity:.5 }} />
            </div>
          </div>
        </div>
      </div>

      {/* Stats bar */}
      <div className="page-section" style={{ padding:'0 24px 56px' }}>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', background:C.white, borderRadius:20, overflow:'hidden', boxShadow:'0 4px 24px rgba(0,0,0,0.06)', border:`1px solid ${C.card}` }}>
          {SITE_STATS.map((s, i) => {
            const icons = [
              <Wind size={22} color={C.primary} />,
              <Package size={22} color={C.primary} />,
              <Heart size={22} color={C.primary} />,
              <Recycle size={22} color={C.primary} />,
            ];
            return (
              <div key={s.label} className="anim-fade-up" style={{ display:'flex', flexDirection:'column', alignItems:'center', padding:'22px 12px', gap:6, borderRight: i < 3 ? `1px solid ${C.card}` : 'none', animationDelay:`${i*80}ms`, animationFillMode:'both' }}>
                {icons[i]}
                <span style={{ fontFamily:F.h, fontWeight:800, fontSize:24, color:C.primary }}>{s.value}</span>
                <span style={{ fontFamily:F.b, fontSize:12, color:C.muted, textAlign:'center' }}>{s.label}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ── CATEGORIES SECTION ────────────────────────────────────────────────────────
const CATEGORY_IMAGES = {
  'Kitchen':       'https://i.pinimg.com/736x/42/f5/02/42f50239715b3e91e82133d762d2fb7a.jpg',
  'Personal Care': 'https://i.pinimg.com/736x/c3/a5/85/c3a585293f7355db976498314a75bfd2.jpg',
  'Home & Living': 'https://i.pinimg.com/736x/11/a9/80/11a9806de50d30ff2eb0aea5ecbc5d92.jpg',
  'Accessories':   'https://i.pinimg.com/736x/54/d5/e6/54d5e60e11c0afb8fb3227125f35dd68.jpg',
  'Stationery':    'https://i.pinimg.com/736x/f9/c5/b3/f9c5b3c5267a892ece4227e696ee2a37.jpg',
};

function Categories() {
  const [ref, visible] = useInView();
  return (
    <section id="categories" style={{ background:C.white, padding:'64px 24px' }}>
      <div className="page-section" ref={ref}>
        <div style={{ display:'flex', alignItems:'flex-end', justifyContent:'space-between', marginBottom:36 }}>
          <div>
            <p className="section-label" style={{ marginBottom:4 }}>Browse</p>
            <h2 style={{ fontFamily:F.h, fontWeight:800, fontSize:'clamp(20px,3vw,32px)', color:C.text }}>Shop by Category</h2>
          </div>
          <Link to="/shop" style={{ display:'flex', alignItems:'center', gap:4, fontFamily:F.b, fontSize:13, fontWeight:600, color:C.primary, textDecoration:'none' }}>
            View all <ChevronRight size={15} />
          </Link>
        </div>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(5,1fr)', gap:16 }}>
          {Object.entries(CATEGORY_META).map(([name, meta], i) => (
            <Link key={name} to="/shop" style={{ textDecoration:'none' }}>
              <div
                className="card-hover"
                style={{ borderRadius:20, overflow:'hidden', background:C.bg, border:`1.5px solid ${C.card}`, opacity:visible?1:0, transform:visible?'translateY(0)':'translateY(20px)', transition:`all 0.55s ease ${i*60}ms`, cursor:'pointer' }}
              >
                {/*photo*/}
                <div style={{ width:'100%', height:160, overflow:'hidden', background:'#F5F0E8' }}>
                <img
                src={CATEGORY_IMAGES[name]}
                alt={name}
                style={{ width:'100%', height:'100%', objectFit:'cover', objectPosition:'center', transition:'transform 0.4s ease' }}
                onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.08)'}
                onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
                />
                </div>
                {/* Label */}
                <div style={{ padding:'12px 16px', textAlign:'center' }}>
                  <p style={{ fontFamily:F.b, fontWeight:700, fontSize:14, color:C.text, margin:'0 0 2px' }}>{name}</p>
                  <p style={{ fontFamily:F.b, fontSize:11, color:C.muted, margin:0 }}>{PRODUCTS.filter(p => p.category === name).length}+ Items</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── FEATURED PRODUCTS ─────────────────────────────────────────────────────────
function FeaturedProducts() {
  const [tab, setTab] = useState('All');
  const tabs = ['All', 'Kitchen', 'Personal Care', 'Home & Living'];
  const filtered = tab === 'All' ? PRODUCTS.slice(0, 8) : PRODUCTS.filter(p => p.category === tab).slice(0, 8);

  return (
    <section style={{ background:C.bg, padding:'72px 0' }}>
      <div className="page-section" style={{ padding:'0 24px' }}>
        <div style={{ display:'flex', alignItems:'flex-start', justifyContent:'space-between', marginBottom:24, flexWrap:'wrap', gap:16 }}>
          <div>
            <p className="section-label" style={{ marginBottom:4 }}>Curated</p>
            <h2 style={{ fontFamily:F.h, fontWeight:800, fontSize:'clamp(20px,3vw,32px)', color:C.text }}>Featured Eco Products</h2>
          </div>
          <Link to="/shop" className="btn-primary" style={{ padding:'10px 20px', fontSize:13 }}>
            All Products <ArrowRight size={14} />
          </Link>
        </div>

        {/* Category filter tabs */}
        <div style={{ display:'flex', gap:7, marginBottom:28, flexWrap:'wrap' }}>
          {tabs.map(t => (
            <button key={t} onClick={() => setTab(t)} style={{ padding:'7px 16px', borderRadius:99, border: tab === t ? 'none' : `1px solid ${C.border}`, cursor:'pointer', fontFamily:F.b, fontSize:12, fontWeight:600, background: tab === t ? C.primary : C.white, color: tab === t ? '#fff' : C.muted, boxShadow: tab === t ? '0 3px 10px rgba(46,125,50,0.25)' : 'none', transition:'all 0.15s' }}>
              {t}
            </button>
          ))}
        </div>

        {/* Product grid */}
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(220px,1fr))', gap:18 }}>
          {filtered.map((p, i) => <ProductCard key={p.id} product={p} delay={i * 40} />)}
        </div>
      </div>
    </section>
  );
}

// ── HOW IT WORKS ──────────────────────────────────────────────────────────────
// id="how-it-works" — this is the anchor the navbar "How It Works" link scrolls to
function HowItWorks() {
  const [ref, visible] = useInView();
  return (
    <section id="how-it-works" style={{ background:C.white, padding:'72px 24px' }}>
      <div className="page-section" ref={ref}>
        <div style={{ textAlign:'center', marginBottom:52 }}>
          <p className="section-label" style={{ marginBottom:8 }}>Transparency</p>
          <h2 style={{ fontFamily:F.h, fontWeight:800, fontSize:'clamp(20px,3vw,34px)', color:C.text, marginBottom:12 }}>How Carbon Labels Work</h2>
          <p style={{ fontFamily:F.b, fontSize:15, color:C.muted, maxWidth:540, margin:'0 auto' }}>We make sustainability simple and transparent — so you know exactly what you're buying.</p>
        </div>

        <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:20, marginBottom:32 }}>
          {HOW_IT_WORKS.map((step, i) => (
            <div key={step.step} style={{ position:'relative', padding:28, background:C.bg, borderRadius:22, border:`1.5px solid ${C.card}`, opacity:visible?1:0, transform:visible?'translateY(0)':'translateY(24px)', transition:`all 0.55s ease ${i*120}ms` }}>
              <div style={{ position:'absolute', top:20, right:20, fontFamily:F.h, fontWeight:900, fontSize:52, color:C.light, lineHeight:1 }}>{step.step}</div>
              <div style={{ width:50, height:50, borderRadius:14, background:step.color, display:'flex', alignItems:'center', justifyContent:'center', marginBottom:16 }}>
              {i === 0 && <ShieldCheck size={24} color={step.iconColor} />}
              {i === 1 && <BarChart2 size={24} color={step.iconColor} />}
              {i === 2 && <Award size={24} color={step.iconColor} />}
              </div>
              <h3 style={{ fontFamily:F.b, fontWeight:700, fontSize:16, color:C.text, margin:'0 0 10px' }}>{step.title}</h3>
              <p style={{ fontFamily:F.b, fontSize:13, color:'#777', lineHeight:1.65 }}>{step.desc}</p>
            </div>
          ))}
        </div>

        {/* Eco grade legend */}
        <div style={{ display:'grid', gridTemplateColumns:'1fr auto', gap:32, background:C.bg, borderRadius:22, padding:'28px 32px', border:`1.5px solid ${C.light}`, alignItems:'center' }}>
          <div>
            <h3 style={{ fontFamily:F.b, fontWeight:700, fontSize:18, color:C.text, marginBottom:10 }}>Understanding Eco Scores</h3>
            <p style={{ fontFamily:F.b, fontSize:14, color:'#777', lineHeight:1.7, marginBottom:14, maxWidth:520 }}>
              Every product is assessed on carbon emissions, material sourcing, packaging, and ethical production. Our A+–C grading makes sustainability easy to compare at a glance.
            </p>
            <div style={{ display:'inline-flex', alignItems:'center', gap:8, background:C.light, borderRadius:10, padding:'9px 14px' }}>
              <TrendingDown size={15} color={C.primary} />
              <span style={{ fontFamily:F.b, fontSize:13, fontWeight:500, color:C.primary }}>"Produces 60% less CO₂ than standard alternatives."</span>
            </div>
          </div>
          <div style={{ display:'flex', flexDirection:'column', gap:8, minWidth:190 }}>
            {Object.entries(ECO_GRADES).map(([g, m]) => (
              <div key={g} style={{ display:'flex', alignItems:'center', gap:12, padding:'10px 16px', borderRadius:12, background:m.bg }}>
                <span style={{ fontFamily:F.h, fontWeight:800, fontSize:15, color:m.color, width:24 }}>{g}</span>
                <div style={{ width:1, height:16, background:m.color, opacity:.3 }} />
                <span style={{ fontFamily:F.b, fontSize:12, fontWeight:500, color:m.color }}>{m.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ── ABOUT SECTION ─────────────────────────────────────────────────────────────
// id="about" — this is the anchor the navbar "About" link scrolls to
function About() {
  const [ref, visible] = useInView();
  return (
    <section id="about" style={{ background:C.bg, padding:'72px 24px' }}>
      <div className="page-section" ref={ref}>
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:48, alignItems:'center' }} className="responsive-2col">
          <div style={{ opacity:visible?1:0, transform:visible?'translateY(0)':'translateY(24px)', transition:'all 0.6s ease' }}>
            <p className="section-label" style={{ marginBottom:8 }}>Our Story</p>
            <h2 style={{ fontFamily:F.h, fontWeight:800, fontSize:'clamp(20px,3vw,34px)', color:C.text, marginBottom:16, lineHeight:1.2 }}>
              Built for Nigeria,<br />Built for the Planet
            </h2>
            <p style={{ fontFamily:F.b, fontSize:14, color:'#666', lineHeight:1.8, marginBottom:16 }}>
              EcoBuy was founded with a simple mission: make sustainable shopping easy and accessible for Nigerians. We believe every purchase decision has an environmental impact — and we want to help you make the best choice.
            </p>
            <p style={{ fontFamily:F.b, fontSize:14, color:'#666', lineHeight:1.8, marginBottom:24 }}>
              Every product on our platform is hand-verified for sustainability. We show you a clear Eco Score (A+, A, B, or C) and the exact CO₂ footprint so you shop with full transparency.
            </p>
            <div style={{ display:'flex', gap:16, flexWrap:'wrap' }}>
              {[{ v:'120+', l:'Eco Brands'}, { v:'₦0', l:'Greenwashing'}, { v:'24/7', l:'Support'}].map(s => (
                <div key={s.l} style={{ textAlign:'center', padding:'16px 20px', background:C.light, borderRadius:14, minWidth:90 }}>
                  <p style={{ fontFamily:F.h, fontWeight:800, fontSize:22, color:C.primary, margin:0 }}>{s.v}</p>
                  <p style={{ fontFamily:F.b, fontSize:11, color:C.muted, margin:0 }}>{s.l}</p>
                </div>
              ))}
            </div>
          </div>
          <div style={{ opacity:visible?1:0, transform:visible?'translateY(0)':'translateY(24px)', transition:'all 0.6s ease 0.15s' }}>
            <div style={{ background:'linear-gradient(135deg,#E8F5E9,#F1F8E9)', borderRadius:24, padding:32, border:`1.5px solid ${C.light}` }}>
              {[
                { icon: <Globe size={20} color="#2E7D32" />,        title:'Carbon Transparent', desc:'Every product shows its exact CO₂ footprint — no hidden emissions.' },
                { icon: <Users size={20} color="#2E7D32" />,         title:'Nigerian Artisans',  desc:'We support local eco-conscious makers and ethical producers across Nigeria.' },
                { icon: <RefreshCw size={20} color="#2E7D32" />,     title:'Circular Economy',   desc:'We prioritise products designed to be reused, recycled, or composted.' },
                { icon: <PackageCheck size={20} color="#2E7D32" />,  title:'Eco Delivery',       desc:'Our packaging is 100% recyclable. Choose our Eco Delivery option at checkout.' },
              ].map(f => (
                <div key={f.title} style={{ display:'flex', gap:14, marginBottom:20, alignItems:'flex-start' }}>
                  <div style={{ width:40, height:40, borderRadius:11, background:C.white, display:'flex', alignItems:'center', justifyContent:'center', fontSize:20, flexShrink:0, boxShadow:'0 2px 8px rgba(46,125,50,0.1)' }}>{f.icon}</div>
                  <div>
                    <p style={{ fontFamily:F.b, fontWeight:700, fontSize:14, color:C.text, margin:'0 0 3px' }}>{f.title}</p>
                    <p style={{ fontFamily:F.b, fontSize:12, color:C.muted, margin:0, lineHeight:1.5 }}>{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ── TESTIMONIALS ──────────────────────────────────────────────────────────────
function Testimonials() {
  const [ref, visible] = useInView();
  return (
    <section style={{ background:C.white, padding:'72px 24px' }}>
      <div className="page-section" ref={ref}>
        <div style={{ textAlign:'center', marginBottom:48 }}>
          <p className="section-label" style={{ marginBottom:8 }}>Community</p>
          <h2 style={{ fontFamily:F.h, fontWeight:800, fontSize:'clamp(20px,3vw,32px)', color:C.text }}>What Nigerian Eco Shoppers Say</h2>
        </div>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:20 }}>
          {TESTIMONIALS.map((t, i) => (
            <div key={t.id} style={{ background:C.bg, borderRadius:22, padding:28, border:`1.5px solid ${C.card}`, display:'flex', flexDirection:'column', gap:14, opacity:visible?1:0, transform:visible?'translateY(0)':'translateY(24px)', transition:`all 0.55s ease ${i*120}ms` }}>
              <div style={{ display:'flex', gap:3 }}>{[1,2,3,4,5].map(s => <Star key={s} size={13} color="#F59E0B" fill="#F59E0B" />)}</div>
              <p style={{ fontFamily:F.b, fontSize:13, color:'#555', lineHeight:1.75, flex:1 }}>"{t.text}"</p>
              <div style={{ display:'inline-flex', alignItems:'center', gap:5, background:C.light, borderRadius:8, padding:'5px 10px', width:'fit-content' }}>
                <span style={{ fontSize:11 }}>🌿</span>
                <span style={{ fontFamily:F.b, fontSize:11, fontWeight:600, color:C.primary }}>Saved {t.savedCO2} CO₂</span>
              </div>
              <div style={{ display:'flex', alignItems:'center', gap:10, paddingTop:4, borderTop:`1px solid ${C.card}` }}>
                <div style={{ width:38, height:38, borderRadius:'50%', background:t.avatarBg, color:t.avatarColor, display:'flex', alignItems:'center', justifyContent:'center', fontFamily:F.h, fontWeight:700, fontSize:15 }}>{t.avatar}</div>
                <div>
                  <p style={{ fontFamily:F.b, fontWeight:600, fontSize:13, color:C.text, margin:0 }}>{t.name}</p>
                  <p style={{ fontFamily:F.b, fontSize:11, color:C.muted, margin:0 }}>{t.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── CTA BANNER ────────────────────────────────────────────────────────────────
function CTABanner() {
  return (
    <section style={{ padding:'0 24px 72px', background:C.bg }}>
      <div className="page-section">
        <div style={{ position:'relative', overflow:'hidden', borderRadius:28, padding:'56px 40px', textAlign:'center', background:'linear-gradient(135deg,#1B5E20 0%,#2E7D32 55%,#388E3C 100%)' }}>
          <div className="dot-grid-light" style={{ position:'absolute', inset:0, opacity:.12, pointerEvents:'none' }} />
          <div style={{ position:'relative', zIndex:1, display:'flex', flexDirection:'column', alignItems:'center', gap:16, maxWidth:560, margin:'0 auto' }}>
            <Globe size={40} color="#A5D6A7" />
            <h2 style={{ fontFamily:F.h, fontWeight:800, fontSize:'clamp(22px,3vw,36px)', color:'#fff', lineHeight:1.2 }}>Together, we can make Nigeria greener.</h2>
            <p style={{ fontFamily:F.b, fontSize:15, color:'#B9DFB9' }}>Small choices today, better tomorrow for Nigeria and the planet.</p>
            <div style={{ display:'flex', gap:12, flexWrap:'wrap', justifyContent:'center' }}>
              <Link to="/register" style={{ display:'inline-flex', alignItems:'center', gap:8, background:'#fff', color:C.primary, padding:'13px 28px', borderRadius:99, fontFamily:F.b, fontSize:14, fontWeight:700, textDecoration:'none', boxShadow:'0 4px 20px rgba(0,0,0,0.12)' }}>
                Join the Movement <ArrowRight size={15} />
              </Link>
              <Link to="/shop" style={{ display:'inline-flex', alignItems:'center', gap:8, color:'#fff', padding:'13px 28px', borderRadius:99, fontFamily:F.b, fontSize:14, fontWeight:600, textDecoration:'none', border:'1.5px solid rgba(255,255,255,0.4)' }}>
                Browse Products
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ── PAGE EXPORT ───────────────────────────────────────────────────────────────
export default function Home() {
  return (
    <div>
      <Hero />
      <Categories />
      <FeaturedProducts />
      <HowItWorks />
      <About />
      <Testimonials />
      <CTABanner />
    </div>
  );
}
