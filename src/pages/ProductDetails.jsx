import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, ShoppingCart, Heart, Check, Share2, Shield, Truck, RotateCcw, Star, Leaf, Package, Sparkles } from 'lucide-react';
import { productApi } from '../services/api';
import { useCart } from '../context/CartContext';
import { EcoScoreBadge, CarbonBadge, EcoRing, SavingChip, StarRow } from '../components/common/EcoBadges';
import ProductCard from '../components/product/ProductCard';

const C = { primary:'#2E7D32', dark:'#1B5E20', light:'#E8F5E9', accent:'#66BB6A', text:'#1B1B1B', muted:'#6B7280', border:'#E8E8E0', card:'#F0F0E8', bg:'#F8F7F2', white:'#FFFFFF' };
const F = { h:"'Inter',sans-serif", b:"'Inter',sans-serif" };

const TABS = ['Overview', 'Materials & Impact', 'Compare', 'Reviews'];

const MOCK_REVIEWS = [
  { name:'Ananya M.', loc:'Bengaluru', rating:5, date:'May 2025', text:'Absolutely love this product! Quality is exceptional and I feel good knowing the carbon impact is minimal.' },
  { name:'Rohan K.',  loc:'Delhi',     rating:5, date:'Apr 2025', text:'Switched from conventional options and never looked back. Fast delivery, great eco-packaging!' },
  { name:'Priya S.',  loc:'Mumbai',    rating:4, date:'Apr 2025', text:'Great product, solid build quality. A bit pricey but totally worth it for the eco credentials.' },
];

// Thumbnail icons used as decorative overlays when no extra images exist
const THUMB_ICONS = [
  { icon: Leaf,     label: 'Eco Materials' },
  { icon: Package,  label: 'Packaging' },
  { icon: Sparkles, label: 'Features' },
];

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart, toggleWishlist, isInCart, isWishlisted } = useCart();
  const [product, setProduct] = useState(null);
  const [related, setRelated] = useState([]);
  const [loadingApi, setLoadingApi] = useState(true);
  const [apiError, setApiError] = useState('');

  const [qty,        setQty]        = useState(1);
  const [activeTab,  setActiveTab]  = useState(0);
  const [activeThumb,setActiveThumb]= useState(0);
  const [addedPop,   setAddedPop]   = useState(false);
  const [imgHov,     setImgHov]     = useState(false);
  const [imgError,   setImgError]   = useState(false);

  useEffect(() => { window.scrollTo(0, 0); }, [id]);

  useEffect(() => {
    let mounted = true;
    setLoadingApi(true);
    let fetchedProduct = null;
    productApi.details(id)
      .then((res) => {
        const p = res && (res.product || res);
        if (!mounted) return;
        if (!p) {
          setApiError('Product not found');
          setLoadingApi(false);
          return;
        }
        fetchedProduct = { ...p, id: p.id ?? p._id };
        setProduct(fetchedProduct);
        // fetch product list to compute related items
        return productApi.list();
      })
      .then(listRes => {
        if (!mounted) return;
        const list = Array.isArray(listRes) ? listRes : (listRes.data || []);
        const relatedList = list
          .map(p => ({ ...p, id: p.id ?? p._id }))
          .filter(p => fetchedProduct ? (p.id !== fetchedProduct.id && p.category === fetchedProduct.category) : false)
          .slice(0, 4);
        setRelated(relatedList);
        setLoadingApi(false);
      })
      .catch(err => {
        if (!mounted) return;
        setApiError(err.message || 'Failed to load product');
        setLoadingApi(false);
      });
    return () => { mounted = false; };
  }, [id]);

  if (loadingApi) return (<div style={{ padding:40, textAlign:'center' }}>Loading product…</div>);
  if (apiError || !product) return (
    <div style={{ display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', minHeight:'60vh', gap:16, textAlign:'center', padding:24 }}>
      <h2 style={{ fontFamily:F.h, fontWeight:800, fontSize:26, color:C.text }}>{apiError || 'Product not found'}</h2>
      <Link to="/shop" style={{ padding:'11px 24px', background:C.primary, color:'#fff', borderRadius:99, fontFamily:F.b, fontSize:13, fontWeight:700, textDecoration:'none' }}>Back to Shop</Link>
    </div>
  );

  const inCart  = isInCart(product.id);
  const wished  = isWishlisted(product.id);
  const savings = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);

  const handleAddToCart = () => {
    for (let i = 0; i < qty; i++) addToCart(product);
    setAddedPop(true);
    setTimeout(() => setAddedPop(false), 2000);
  };

  return (
    <div style={{ background:C.bg, minHeight:'100vh' }}>
      <div className="page-section" style={{ padding:'24px 24px 80px' }}>

        {/* Breadcrumb */}
        <div style={{ display:'flex', alignItems:'center', gap:6, marginBottom:22, fontFamily:F.b, fontSize:12, color:C.muted, flexWrap:'wrap' }}>
          <Link to="/" style={{ color:C.muted, textDecoration:'none' }}>Home</Link>
          <span>›</span>
          <Link to="/shop" style={{ color:C.muted, textDecoration:'none' }}>Shop</Link>
          <span>›</span>
          <span style={{ color:C.muted }}>{product.category}</span>
          <span>›</span>
          <span style={{ color:C.primary, fontWeight:500 }}>{product.name}</span>
        </div>

        {/* Back */}
        <button onClick={() => navigate(-1)} style={{ display:'inline-flex', alignItems:'center', gap:6, fontFamily:F.b, fontSize:13, fontWeight:600, color:C.primary, background:'none', border:'none', cursor:'pointer', marginBottom:22, padding:0 }}>
          <ArrowLeft size={16} /> Back
        </button>

        {/* Main grid */}
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:40, alignItems:'flex-start', marginBottom:48 }}>

          {/* Left: Image */}
          <div style={{ display:'flex', flexDirection:'column', gap:12 }}>

            {/* Main image */}
            <div
              onMouseEnter={() => setImgHov(true)}
              onMouseLeave={() => setImgHov(false)}
              style={{ position:'relative', height:400, background:'linear-gradient(145deg,#F1F8E9 0%,#F8F7F2 100%)', borderRadius:24, overflow:'hidden', border:`1.5px solid ${C.card}`, boxShadow:'0 4px 24px rgba(46,125,50,0.07)', transition:'box-shadow 0.25s' }}
            >
              <span style={{ position:'absolute', top:16, left:16, zIndex:2, background:product.badgeColor, color:'#fff', fontFamily:F.b, fontSize:10, fontWeight:700, padding:'3px 10px', borderRadius:99 }}>
                {product.badge}
              </span>
              {savings > 0 && (
                <span style={{ position:'absolute', top:16, right:16, zIndex:2, background:'#EF5350', color:'#fff', fontFamily:F.b, fontSize:10, fontWeight:700, padding:'3px 10px', borderRadius:99 }}>
                  −{savings}%
                </span>
              )}
              {!imgError ? (
                <img
                  src={product.image}
                  alt={product.name}
                  onError={() => setImgError(true)}
                  style={{ width:'100%', height:'100%', objectFit:'cover', transform: imgHov ? 'scale(1.06)' : 'scale(1)', transition: 'transform 0.3s ease' }}
                />
              ) : (
                <div style={{ width:'100%', height:'100%', display:'flex', alignItems:'center', justifyContent:'center' }}>
                  <Leaf size={64} color={C.accent} />
                </div>
              )}
              <div style={{ position:'absolute', bottom:16, right:16, zIndex:2 }}>
                <EcoRing grade={product.ecoScore} size={60} />
              </div>
            </div>

            {/* Thumbnail row */}
            <div style={{ display:'flex', gap:8 }}>
              {/* First thumb: product image */}
              <div
                onClick={() => setActiveThumb(0)}
                style={{ flex:1, height:72, borderRadius:12, border:`2px solid ${activeThumb===0?C.primary:C.border}`, overflow:'hidden', cursor:'pointer', transition:'border-color 0.15s' }}
              >
                <img src={product.image} alt={product.name} style={{ width:'100%', height:'100%', objectFit:'cover' }} />
              </div>

              {/* Decorative info thumbs */}
              {THUMB_ICONS.map(({ icon: Icon, label }, i) => (
                <div
                  key={i}
                  onClick={() => setActiveThumb(i + 1)}
                  style={{ flex:1, height:72, borderRadius:12, background:activeThumb===i+1?C.light:C.card, border:`2px solid ${activeThumb===i+1?C.primary:C.border}`, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', gap:4, cursor:'pointer', transition:'all 0.15s' }}
                >
                  <Icon size={20} color={activeThumb===i+1?C.primary:C.muted} />
                  <span style={{ fontFamily:F.b, fontSize:8, fontWeight:600, color:activeThumb===i+1?C.primary:C.muted, textAlign:'center', lineHeight:1.2 }}>{label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Info */}
          <div style={{ display:'flex', flexDirection:'column', gap:18 }}>
            <div style={{ display:'flex', gap:8, flexWrap:'wrap' }}>
              <span style={{ fontFamily:F.b, fontSize:11, fontWeight:600, color:C.muted, background:C.card, padding:'3px 10px', borderRadius:99 }}>{product.category}</span>
              <EcoScoreBadge grade={product.ecoScore} size="md" />
              <CarbonBadge co2={product.co2} size="md" />
            </div>

            <h1 style={{ fontFamily:F.h, fontWeight:800, fontSize:'clamp(22px,3vw,32px)', color:C.text, lineHeight:1.2, margin:0 }}>
              {product.name}
            </h1>

            <div style={{ display:'flex', flexDirection:'column', gap:6 }}>
              <p style={{ fontFamily:F.b, fontSize:14, color:C.muted, margin:0 }}>{product.tag}</p>
              <StarRow rating={product.rating} reviews={product.reviews} size={13} />
            </div>

            <SavingChip text={product.saving} />

            <div style={{ display:'flex', alignItems:'baseline', gap:10 }}>
              <span style={{ fontFamily:F.h, fontWeight:800, fontSize:34, color:C.text }}>₦{product.price.toLocaleString()}</span>
              <span style={{ fontFamily:F.b, fontSize:15, color:'#bbb', textDecoration:'line-through' }}>₦{product.originalPrice.toLocaleString()}</span>
              <span style={{ background:'#FFF0F0', color:'#E53935', fontFamily:F.b, fontSize:12, fontWeight:700, padding:'3px 9px', borderRadius:99 }}>Save ₦{(product.originalPrice - product.price).toLocaleString()}</span>
            </div>

            <div>
              <p style={{ fontFamily:F.b, fontSize:12, fontWeight:600, color:C.text, margin:'0 0 8px' }}>Variant</p>
              <div style={{ display:'inline-flex', padding:'7px 14px', background:C.light, border:`1.5px solid ${C.accent}`, borderRadius:10, fontFamily:F.b, fontSize:12, fontWeight:500, color:C.primary }}>
                {product.variant}
              </div>
            </div>

            <div>
              <p style={{ fontFamily:F.b, fontSize:12, fontWeight:600, color:C.text, margin:'0 0 8px' }}>Quantity</p>
              <div style={{ display:'flex', alignItems:'center', background:C.bg, border:`1.5px solid ${C.border}`, borderRadius:12, overflow:'hidden', width:'fit-content' }}>
                <button onClick={() => setQty(q => Math.max(1, q-1))} style={{ width:38, height:38, border:'none', background:'transparent', cursor:'pointer', fontSize:18, color:C.muted, fontWeight:700, display:'flex', alignItems:'center', justifyContent:'center' }}>−</button>
                <span style={{ width:40, textAlign:'center', fontFamily:F.b, fontWeight:700, fontSize:15, color:C.text }}>{qty}</span>
                <button onClick={() => setQty(q => Math.min(10, q+1))} style={{ width:38, height:38, border:'none', background:'transparent', cursor:'pointer', fontSize:18, color:C.primary, fontWeight:700, display:'flex', alignItems:'center', justifyContent:'center' }}>+</button>
              </div>
            </div>

            <div style={{ display:'flex', gap:10 }}>
              <button onClick={handleAddToCart} style={{ flex:2, padding:'14px', background:addedPop||inCart?C.dark:C.primary, color:'#fff', border:'none', borderRadius:14, cursor:'pointer', fontFamily:F.b, fontSize:14, fontWeight:700, display:'flex', alignItems:'center', justifyContent:'center', gap:8, boxShadow:'0 4px 18px rgba(46,125,50,0.3)', transition:'all 0.2s' }}>
                {addedPop ? <><Check size={16}/> Added to Cart!</> : inCart ? <><ShoppingCart size={16}/> Add More</> : <><ShoppingCart size={16}/> Add to Cart</>}
              </button>
              <button onClick={() => toggleWishlist(product)} style={{ width:48, height:48, flexShrink:0, borderRadius:14, border:`1.5px solid ${wished?'#E53935':C.border}`, background:wished?'#FFF0F0':C.white, cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center' }}>
                <Heart size={18} fill={wished?'#E53935':'none'} stroke={wished?'#E53935':C.muted} />
              </button>
              <button style={{ width:48, height:48, flexShrink:0, borderRadius:14, border:`1.5px solid ${C.border}`, background:C.white, cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center' }}>
                <Share2 size={16} color={C.muted} />
              </button>
            </div>

            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr 1fr', gap:10 }}>
              {[
                { icon:<Shield size={14}/>, label:'Eco Verified' },
                { icon:<Truck size={14}/>,  label:'Carbon Offset Shipping' },
                { icon:<RotateCcw size={14}/>, label:'30-Day Returns' },
              ].map(p => (
                <div key={p.label} style={{ display:'flex', flexDirection:'column', alignItems:'center', gap:5, padding:'10px 6px', background:C.light, borderRadius:12, textAlign:'center' }}>
                  <div style={{ color:C.primary }}>{p.icon}</div>
                  <span style={{ fontFamily:F.b, fontSize:10, fontWeight:500, color:C.primary, lineHeight:1.3 }}>{p.label}</span>
                </div>
              ))}
            </div>

            <p style={{ fontFamily:F.b, fontSize:14, color:'#666', lineHeight:1.75, margin:0 }}>{product.description}</p>

            <div style={{ display:'flex', gap:6, flexWrap:'wrap' }}>
              {['GOTS Certified','Fair Trade','Artisan Verified','Carbon Neutral'].map(c => (
                <span key={c} style={{ background:C.card, fontFamily:F.b, fontSize:10, fontWeight:600, color:C.muted, padding:'3px 10px', borderRadius:99 }}>✓ {c}</span>
              ))}
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div style={{ marginBottom:48 }}>
          <div style={{ display:'flex', gap:0, borderBottom:`2px solid ${C.card}`, marginBottom:28 }}>
            {TABS.map((tab, i) => (
              <button key={tab} onClick={() => setActiveTab(i)} style={{ padding:'12px 22px', border:'none', background:'none', cursor:'pointer', fontFamily:F.b, fontSize:13, fontWeight:activeTab===i?700:400, color:activeTab===i?C.primary:C.muted, borderBottom:`2px solid ${activeTab===i?C.primary:'transparent'}`, marginBottom:-2, transition:'all 0.15s' }}>
                {tab}
              </button>
            ))}
          </div>

          {activeTab === 0 && (
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:20 }}>
              <div style={{ background:C.white, borderRadius:18, padding:'24px', border:`1.5px solid ${C.card}` }}>
                <h3 style={{ fontFamily:F.b, fontWeight:700, fontSize:16, color:C.text, marginBottom:16 }}>Key Features</h3>
                <div style={{ display:'flex', flexDirection:'column', gap:10 }}>
                  {[
                    `Made from ${product.material}`,
                    'Biodegradable packaging',
                    'Carbon-offset shipping included',
                    'Ethically sourced materials',
                    'Lasts 3–5x longer than conventional alternatives',
                  ].map(f => (
                    <div key={f} style={{ display:'flex', alignItems:'flex-start', gap:8 }}>
                      <Check size={13} color={C.primary} style={{ marginTop:3, flexShrink:0 }} />
                      <span style={{ fontFamily:F.b, fontSize:13, color:'#555' }}>{f}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div style={{ background:C.light, borderRadius:18, padding:'24px', border:`1.5px solid ${C.accent}30` }}>
                <h3 style={{ fontFamily:F.b, fontWeight:700, fontSize:16, color:C.text, marginBottom:16 }}>Carbon Breakdown</h3>
                {[
                  { label:'Raw Materials', pct:30 },
                  { label:'Manufacturing', pct:25 },
                  { label:'Packaging',     pct:15 },
                  { label:'Transport',     pct:20 },
                  { label:'End of Life',   pct:10 },
                ].map(s => (
                  <div key={s.label} style={{ marginBottom:10 }}>
                    <div style={{ display:'flex', justifyContent:'space-between', marginBottom:4 }}>
                      <span style={{ fontFamily:F.b, fontSize:12, color:C.muted }}>{s.label}</span>
                      <span style={{ fontFamily:F.b, fontSize:12, fontWeight:600, color:C.primary }}>{s.pct}%</span>
                    </div>
                    <div className="eco-bar" style={{ height:6 }}>
                      <div className="eco-bar-fill" style={{ width:`${s.pct}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 1 && (
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:20 }}>
              <div style={{ background:C.white, borderRadius:18, padding:'24px', border:`1.5px solid ${C.card}` }}>
                <h3 style={{ fontFamily:F.b, fontWeight:700, fontSize:16, color:C.text, marginBottom:14 }}>Material Details</h3>
                <div style={{ display:'flex', flexDirection:'column', gap:12 }}>
                  {[
                    { k:'Primary Material', v:product.material },
                    { k:'Packaging',        v:'Seed paper · recyclable' },
                    { k:'Dyes/Finishes',    v:'Non-toxic, natural' },
                    { k:'Certifications',   v:'GOTS · Fair Trade' },
                    { k:'Compostable',      v:'Yes — within 12 months' },
                  ].map(r => (
                    <div key={r.k} style={{ display:'flex', justifyContent:'space-between', paddingBottom:10, borderBottom:`1px solid ${C.card}` }}>
                      <span style={{ fontFamily:F.b, fontSize:12, color:C.muted }}>{r.k}</span>
                      <span style={{ fontFamily:F.b, fontSize:12, fontWeight:600, color:C.text }}>{r.v}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div style={{ background:'linear-gradient(135deg,#E8F5E9,#F1F8E9)', borderRadius:18, padding:'24px', border:`1.5px solid ${C.light}` }}>
                <h3 style={{ fontFamily:F.b, fontWeight:700, fontSize:16, color:C.text, marginBottom:14 }}>Lifecycle Impact</h3>
                {['Sourcing','Manufacturing','Use Phase','End of Life'].map((phase, i) => (
                  <div key={phase} style={{ display:'flex', gap:12, marginBottom:14, alignItems:'flex-start' }}>
                    <div style={{ width:26, height:26, borderRadius:'50%', background:C.primary, color:'#fff', display:'flex', alignItems:'center', justifyContent:'center', fontFamily:F.b, fontWeight:700, fontSize:11, flexShrink:0 }}>{i+1}</div>
                    <div>
                      <p style={{ fontFamily:F.b, fontWeight:700, fontSize:13, color:C.text, margin:'0 0 2px' }}>{phase}</p>
                      <p style={{ fontFamily:F.b, fontSize:12, color:C.muted, margin:0 }}>Eco-optimised at every step. {i===3?'Fully compostable.':'Minimal waste output.'}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 2 && (
            <div style={{ background:C.white, borderRadius:18, border:`1.5px solid ${C.card}`, overflow:'hidden' }}>
              <table style={{ width:'100%', borderCollapse:'collapse', fontFamily:F.b, fontSize:13 }}>
                <thead>
                  <tr style={{ background:C.light }}>
                    <th style={{ padding:'14px 18px', textAlign:'left', fontWeight:700, color:C.text }}>Feature</th>
                    <th style={{ padding:'14px 18px', textAlign:'center', fontWeight:700, color:C.primary, background:'#D4EDDA' }}>{product.name}</th>
                    <th style={{ padding:'14px 18px', textAlign:'center', fontWeight:700, color:C.muted }}>Conventional Alternative</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ['CO₂ Footprint', `${product.co2} kg`, `${(product.co2 * 4).toFixed(1)} kg`],
                    ['Material',      product.material, 'Plastic / Synthetic'],
                    ['Biodegradable', 'Yes', 'No'],
                    ['Packaging',     'Zero-waste', 'Plastic wrap'],
                    ['Lifespan',      '3–5× longer', 'Standard'],
                    ['Eco Score',     product.ecoScore, 'C / D'],
                    ['Price',         `₦${product.price.toLocaleString()}`, `₦${Math.round(product.price * 0.7).toLocaleString()}`],
                  ].map(([feat, eco, conv]) => (
                    <tr key={feat} style={{ borderBottom:`1px solid ${C.card}` }}>
                      <td style={{ padding:'12px 18px', color:C.muted, fontWeight:500 }}>{feat}</td>
                      <td style={{ padding:'12px 18px', textAlign:'center', fontWeight:600, color:C.primary, background:'#F9FFF9' }}>{eco}</td>
                      <td style={{ padding:'12px 18px', textAlign:'center', color:'#999' }}>{conv}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {activeTab === 3 && (
            <div style={{ display:'flex', flexDirection:'column', gap:14 }}>
              <div style={{ display:'flex', gap:20, alignItems:'center', background:C.white, borderRadius:18, padding:'20px 24px', border:`1.5px solid ${C.card}` }}>
                <div style={{ textAlign:'center', flexShrink:0 }}>
                  <p style={{ fontFamily:F.h, fontWeight:800, fontSize:48, color:C.text, margin:0, lineHeight:1 }}>{product.rating}</p>
                  <StarRow rating={product.rating} size={14} />
                  <p style={{ fontFamily:F.b, fontSize:11, color:C.muted, margin:'4px 0 0' }}>{product.reviews} reviews</p>
                </div>
                <div style={{ flex:1 }}>
                  {[5,4,3,2,1].map(star => {
                    const pct = star === 5 ? 72 : star === 4 ? 19 : star === 3 ? 6 : star === 2 ? 2 : 1;
                    return (
                      <div key={star} style={{ display:'flex', alignItems:'center', gap:8, marginBottom:5 }}>
                        <span style={{ fontFamily:F.b, fontSize:11, color:C.muted, width:10 }}>{star}</span>
                        <Star size={11} fill="#f5a623" color="#f5a623" />
                        <div className="eco-bar" style={{ flex:1, height:6 }}>
                          <div className="eco-bar-fill" style={{ width:`${pct}%` }} />
                        </div>
                        <span style={{ fontFamily:F.b, fontSize:11, color:C.muted, width:28 }}>{pct}%</span>
                      </div>
                    );
                  })}
                </div>
              </div>
              {MOCK_REVIEWS.map((r, i) => (
                <div key={i} style={{ background:C.white, borderRadius:16, padding:'18px 20px', border:`1.5px solid ${C.card}` }}>
                  <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:10 }}>
                    <div style={{ display:'flex', alignItems:'center', gap:10 }}>
                      <div style={{ width:36, height:36, borderRadius:'50%', background:C.light, color:C.primary, display:'flex', alignItems:'center', justifyContent:'center', fontFamily:F.h, fontWeight:700, fontSize:14 }}>
                        {r.name[0]}
                      </div>
                      <div>
                        <p style={{ fontFamily:F.b, fontWeight:600, fontSize:13, color:C.text, margin:0 }}>{r.name}</p>
                        <p style={{ fontFamily:F.b, fontSize:11, color:C.muted, margin:0 }}>{r.loc} · {r.date}</p>
                      </div>
                    </div>
                    <StarRow rating={r.rating} size={11} />
                  </div>
                  <p style={{ fontFamily:F.b, fontSize:13, color:'#555', lineHeight:1.7, margin:0 }}>{r.text}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <div>
            <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:22 }}>
              <h2 style={{ fontFamily:F.h, fontWeight:800, fontSize:24, color:C.text, margin:0 }}>You May Also Like</h2>
              <Link to="/shop" style={{ fontFamily:F.b, fontSize:13, fontWeight:600, color:C.primary, textDecoration:'none' }}>View all →</Link>
            </div>
            <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(210px,1fr))', gap:16 }}>
              {related.map((p, i) => <ProductCard key={p.id} product={p} delay={i * 60} />)}
            </div>
          </div>
        )}
      </div>

      {/* Sticky bottom CTA (mobile) */}
      <div className="hide-desktop" style={{ position:'fixed', bottom:0, left:0, right:0, background:C.white, borderTop:`1px solid ${C.card}`, padding:'12px 20px', zIndex:100, display:'flex', gap:10 }}>
        <div>
          <p style={{ fontFamily:F.h, fontWeight:800, fontSize:18, color:C.text, margin:0 }}>₦{product.price.toLocaleString()}</p>
          <EcoScoreBadge grade={product.ecoScore} />
        </div>
        <button onClick={handleAddToCart} style={{ flex:1, padding:'13px', background:C.primary, color:'#fff', border:'none', borderRadius:12, cursor:'pointer', fontFamily:F.b, fontSize:13, fontWeight:700 }}>
          Add to Cart
        </button>
      </div>
    </div>
  );
}