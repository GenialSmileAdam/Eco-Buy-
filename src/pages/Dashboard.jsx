import { useState, useEffect } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import {
  LayoutDashboard, Package, Heart, Globe, MapPin, Settings, LogOut,
  Leaf, Wind, Trophy, Wallet, ShoppingBag,
  Sprout, Recycle, TreePine, Medal,
  ChevronDown, Plus, X, Check, Pencil, ArrowRight, User,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { orderApi, authApi } from '../services/api';
import { EcoRing, EcoScoreBadge } from '../components/common/EcoBadges';
import { getEcoPlaceholder } from '../utils/productMapper';

const C = { primary:'#2E7D32', dark:'#1B5E20', light:'#E8F5E9', accent:'#66BB6A', text:'#1B1B1B', muted:'#6B7280', border:'#E8E8E0', card:'#F0F0E8', bg:'#F8F7F2', white:'#FFFFFF' };
const F = { h:"'Playfair Display',serif", b:"'DM Sans',sans-serif" };

const NAV_ITEMS = [
  { id:'overview',   label:'Dashboard',        icon:<LayoutDashboard size={15}/> },
  { id:'orders',     label:'My Orders',        icon:<Package size={15}/> },
  { id:'wishlist',   label:'My Favorites',     icon:<Heart size={15}/> },
  { id:'impact',     label:'My Impact',        icon:<Globe size={15}/> },
  { id:'addresses',  label:'Addresses',        icon:<MapPin size={15}/> },
  { id:'settings',   label:'Account Settings', icon:<Settings size={15}/> },
];

const STATUS_STYLE = {
  pending:   { bg:'#FFF8E1', color:'#F57F17' },
  paid:      { bg:'#E3F2FD', color:'#1565C0' },
  shipped:   { bg:'#F3E5F5', color:'#6A1B9A' },
  completed: { bg:'#E8F5E9', color:'#2E7D32' },
  cancelled: { bg:'#FFEBEE', color:'#C62828' },
};

const BADGE_ICONS = { Sprout, Trophy, Recycle, TreePine, Globe, Medal };

function BadgeIcon({ name, size=24, color='currentColor' }) {
  const Icon = BADGE_ICONS[name] || Leaf;
  return <Icon size={size} color={color} />;
}

function StatCard({ icon, value, label, sub, color='#2E7D32', bg='#E8F5E9' }) {
  return (
    <div style={{ background:C.white, borderRadius:18, padding:'20px', border:`1.5px solid ${C.card}`, boxShadow:'0 2px 12px rgba(46,125,50,0.06)' }}>
      <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:14 }}>
        <div style={{ width:44, height:44, borderRadius:12, background:bg, display:'flex', alignItems:'center', justifyContent:'center', color }}>{icon}</div>
        {sub && <span style={{ fontFamily:F.b, fontSize:11, fontWeight:600, color, background:bg, padding:'3px 8px', borderRadius:99 }}>{sub}</span>}
      </div>
      <p style={{ fontFamily:F.h, fontWeight:800, fontSize:26, color:C.text, margin:'0 0 4px' }}>{value}</p>
      <p style={{ fontFamily:F.b, fontSize:12, color:C.muted, margin:0 }}>{label}</p>
    </div>
  );
}

function CarbonChart({ data=[] }) {
  const [active, setActive] = useState(null);
  const chart = data.length ? data : [{ month:'—', saved:0 }];
  const max = Math.max(1, ...chart.map(d=>d.saved));
  const total = chart.reduce((s,d)=>s+d.saved,0).toFixed(2);
  return (
    <div style={{ background:C.white, borderRadius:18, padding:'22px', border:`1.5px solid ${C.card}` }}>
      <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:20 }}>
        <div>
          <p style={{ fontFamily:F.b, fontWeight:700, fontSize:15, color:C.text, margin:'0 0 2px' }}>Carbon Savings</p>
          <p style={{ fontFamily:F.b, fontSize:12, color:C.muted, margin:0 }}>Monthly CO₂ tracked (kg)</p>
        </div>
        <span style={{ fontFamily:F.h, fontWeight:800, fontSize:22, color:C.primary }}>{total} kg total</span>
      </div>
      <div style={{ display:'flex', gap:10, alignItems:'flex-end', height:120 }}>
        {chart.map((d,i)=>(
          <div key={d.month} style={{ flex:1, display:'flex', flexDirection:'column', alignItems:'center', gap:6 }}>
            <span style={{ fontFamily:F.b, fontSize:10, color:active===i?C.primary:C.muted, fontWeight:active===i?700:400 }}>{d.saved}</span>
            <div onMouseEnter={()=>setActive(i)} onMouseLeave={()=>setActive(null)} style={{ width:'100%', borderRadius:'6px 6px 0 0', background:active===i?C.primary:C.accent, transition:'background 0.15s', cursor:'pointer', height:`${(d.saved/max)*100}%`, minHeight:8 }}/>
            <span style={{ fontFamily:F.b, fontSize:10, color:C.muted }}>{d.month}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function EmptyState({ icon, title, desc, linkTo, linkText }) {
  return (
    <div style={{ display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', padding:'56px 24px', gap:14, background:C.white, borderRadius:20, border:`1.5px dashed ${C.border}`, textAlign:'center' }}>
      <span style={{ fontSize:52 }}>{icon}</span>
      <p style={{ fontFamily:F.b, fontWeight:700, fontSize:17, color:C.text, margin:0 }}>{title}</p>
      <p style={{ fontFamily:F.b, fontSize:13, color:C.muted, margin:0, maxWidth:280 }}>{desc}</p>
      {linkTo && (
        <Link to={linkTo} style={{ display:'inline-flex', alignItems:'center', gap:6, marginTop:4, padding:'10px 22px', background:C.primary, color:'#fff', borderRadius:99, fontFamily:F.b, fontSize:13, fontWeight:700, textDecoration:'none' }}>
          {linkText} <ArrowRight size={14}/>
        </Link>
      )}
    </div>
  );
}

// ── ORDERS SECTION ────────────────────────────────────────────────────────────
function OrdersSection({ orders }) {
  const [expanded, setExpanded] = useState(null);
  return (
    <div style={{ display:'flex', flexDirection:'column', gap:16 }}>
      <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between' }}>
        <h2 style={{ fontFamily:F.h, fontWeight:800, fontSize:22, color:C.text, margin:0 }}>My Orders</h2>
        <span style={{ fontFamily:F.b, fontSize:13, color:C.muted }}>{orders.length} order{orders.length!==1?'s':''}</span>
      </div>

      {!orders.length
        ? <EmptyState icon="📦" title="No orders yet" desc="Your eco orders will appear here once you checkout." linkTo="/shop" linkText="Start Shopping"/>
        : orders.map(order => {
            const sc = STATUS_STYLE[order.status] || STATUS_STYLE.pending;
            const isOpen = expanded === (order._id || order.id);
            const items = order.products || [];
            const firstName = items[0]?.product?.name;
            const summary = firstName
              ? (items.length > 1 ? `${firstName} + ${items.length-1} more item${items.length-1>1?'s':''}` : firstName)
              : `Order #${(order._id||'').slice(-6)}`;

            return (
              <div key={order._id||order.id} style={{ background:C.white, borderRadius:16, border:`1.5px solid ${C.card}`, overflow:'hidden', boxShadow:'0 2px 10px rgba(46,125,50,0.04)' }}>
                <div onClick={()=>setExpanded(isOpen?null:(order._id||order.id))} style={{ display:'flex', alignItems:'center', gap:14, padding:'14px 18px', cursor:'pointer' }}>
                  <div style={{ width:42, height:42, borderRadius:11, background:C.light, display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
                    <ShoppingBag size={18} color={C.primary}/>
                  </div>
                  <div style={{ flex:1, minWidth:0 }}>
                    <p style={{ fontFamily:F.b, fontWeight:600, fontSize:13, color:C.text, margin:'0 0 3px', overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{summary}</p>
                    <p style={{ fontFamily:F.b, fontSize:11, color:C.muted, margin:0 }}>
                      #{(order._id||'').slice(-8)} · {new Date(order.createdAt||'').toLocaleDateString('en-NG',{day:'numeric',month:'short',year:'numeric'})}
                    </p>
                  </div>
                  <div style={{ display:'flex', flexDirection:'column', alignItems:'flex-end', gap:5, flexShrink:0 }}>
                    <p style={{ fontFamily:F.h, fontWeight:700, fontSize:14, color:C.text, margin:0 }}>₦{(order.totalPrice||0).toLocaleString()}</p>
                    <span style={{ background:sc.bg, color:sc.color, fontFamily:F.b, fontSize:9, fontWeight:700, padding:'2px 8px', borderRadius:99, textTransform:'uppercase' }}>{order.status||'—'}</span>
                  </div>
                  <ChevronDown size={16} color={C.muted} style={{ flexShrink:0, transform:isOpen?'rotate(180deg)':'none', transition:'transform 0.2s' }}/>
                </div>

                {isOpen && (
                  <div style={{ borderTop:`1px solid ${C.card}`, padding:'14px 18px', background:C.bg, display:'flex', flexDirection:'column', gap:10 }}>
                    {items.map((item,i) => (
                      <div key={i} style={{ display:'flex', alignItems:'center', gap:12 }}>
                        <div style={{ width:44, height:44, borderRadius:10, overflow:'hidden', flexShrink:0 }}>
                          <img src={item.product?.image || getEcoPlaceholder(item.product?.name,'')} alt={item.product?.name} onError={e=>{ e.target.onerror=null; e.target.src=getEcoPlaceholder(item.product?.name,''); }} style={{ width:'100%', height:'100%', objectFit:'cover' }}/>
                        </div>
                        <div style={{ flex:1, minWidth:0 }}>
                          <p style={{ fontFamily:F.b, fontWeight:600, fontSize:12, color:C.text, margin:'0 0 1px', overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{item.product?.name||'Product'}</p>
                          <p style={{ fontFamily:F.b, fontSize:10, color:C.muted, margin:0 }}>Qty: {item.quantity} · {item.product?.carbonLabel||''}</p>
                        </div>
                        <p style={{ fontFamily:F.h, fontWeight:600, fontSize:13, color:C.text, margin:0, flexShrink:0 }}>₦{((item.price||0)*item.quantity).toLocaleString()}</p>
                      </div>
                    ))}
                    <div style={{ borderTop:`1px solid ${C.border}`, paddingTop:10, marginTop:2, display:'flex', justifyContent:'space-between', alignItems:'center' }}>
                      <span style={{ fontFamily:F.b, fontSize:11, color:C.muted }}>🌍 {(order.totalCarbonFootprint||0).toFixed(2)} kg CO₂ tracked</span>
                      <span style={{ fontFamily:F.h, fontWeight:700, fontSize:14, color:C.text }}>Total: ₦{(order.totalPrice||0).toLocaleString()}</span>
                    </div>
                  </div>
                )}
              </div>
            );
          })
      }
    </div>
  );
}

// ── WISHLIST SECTION ──────────────────────────────────────────────────────────
function WishlistSection() {
  const { wishlist, toggleWishlist, addToCart, isInCart } = useCart();
  return (
    <div style={{ display:'flex', flexDirection:'column', gap:16 }}>
      <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between' }}>
        <h2 style={{ fontFamily:F.h, fontWeight:800, fontSize:22, color:C.text, margin:0 }}>My Favorites</h2>
        <span style={{ fontFamily:F.b, fontSize:13, color:C.muted }}>{wishlist.length} saved</span>
      </div>

      {!wishlist.length
        ? <EmptyState icon="❤️" title="No favorites yet" desc="Tap the heart on any product to save it here." linkTo="/shop" linkText="Browse Products"/>
        : (
          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(190px,1fr))', gap:14 }}>
            {wishlist.map(product => {
              const inCart = isInCart(product.id);
              return (
                <div key={product.id} style={{ background:C.white, borderRadius:16, border:`1.5px solid ${C.card}`, overflow:'hidden', boxShadow:'0 2px 10px rgba(46,125,50,0.05)', display:'flex', flexDirection:'column' }}>
                  <div style={{ position:'relative', height:140, overflow:'hidden' }}>
                    <img src={product.image || getEcoPlaceholder(product.name, product.category)} alt={product.name} onError={e=>{ e.target.onerror=null; e.target.src=getEcoPlaceholder(product.name, product.category); }} style={{ width:'100%', height:'100%', objectFit:'cover' }}/>
                    <button onClick={()=>{ toggleWishlist(product); showToast('Removed from favourites', 'info'); }} title="Remove from favorites" style={{ position:'absolute', top:8, right:8, width:28, height:28, borderRadius:'50%', background:'rgba(255,255,255,0.9)', border:'none', cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center', boxShadow:'0 1px 4px rgba(0,0,0,0.12)' }}>
                      <Heart size={13} fill="#E53935" stroke="#E53935"/>
                    </button>
                  </div>
                  <div style={{ padding:'11px 13px', flex:1, display:'flex', flexDirection:'column', gap:7 }}>
                    <EcoScoreBadge grade={product.ecoScore}/>
                    <p style={{ fontFamily:F.b, fontWeight:700, fontSize:12, color:C.text, margin:0, lineHeight:1.35, overflow:'hidden', display:'-webkit-box', WebkitLineClamp:2, WebkitBoxOrient:'vertical' }}>{product.name}</p>
                    <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginTop:'auto' }}>
                      <span style={{ fontFamily:F.h, fontWeight:700, fontSize:15, color:C.text }}>₦{product.price.toLocaleString()}</span>
                      <button onClick={()=>{ if(!inCart){ addToCart(product); showToast(`${product.name} added to cart! 🛒`); } }} style={{ display:'flex', alignItems:'center', gap:4, padding:'5px 11px', borderRadius:99, border:'none', cursor:'pointer', background:inCart?C.primary:C.light, color:inCart?'#fff':C.primary, fontFamily:F.b, fontSize:10, fontWeight:700, transition:'all 0.15s' }}>
                        {inCart ? <><Check size={10}/> Added</> : '+ Cart'}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )
      }
    </div>
  );
}

// ── IMPACT SECTION ────────────────────────────────────────────────────────────
function ImpactSection({ orders, carbonChart }) {
  const totalCO2    = orders.reduce((s,o)=>s+(o.totalCarbonFootprint||0), 0);
  const totalSpend  = orders.reduce((s,o)=>s+(o.totalPrice||0), 0);
  const treesYr     = (totalCO2/21).toFixed(1);
  const carKm       = Math.round(totalCO2*5);
  const flightPct   = Math.min(100, Math.round(totalCO2/100*100));
  const labelCounts = orders.reduce((acc,o) => {
    (o.products||[]).forEach(item => {
      const lbl = item.product?.carbonLabel || 'LOW';
      acc[lbl] = (acc[lbl]||0) + 1;
    });
    return acc;
  }, {});

  return (
    <div style={{ display:'flex', flexDirection:'column', gap:18 }}>
      <h2 style={{ fontFamily:F.h, fontWeight:800, fontSize:22, color:C.text, margin:0 }}>My Carbon Impact</h2>

      <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:14 }}>
        <StatCard icon={<Wind size={20}/>} value={`${totalCO2.toFixed(2)} kg`} label="CO₂ Tracked" sub="Total"/>
        <StatCard icon={<Package size={20}/>} value={orders.length} label="Eco Orders" sub="Placed" color="#1565C0" bg="#E3F2FD"/>
        <StatCard icon={<Wallet size={20}/>} value={`₦${totalSpend.toLocaleString()}`} label="Invested in Eco" sub="Total"/>
      </div>

      <CarbonChart data={carbonChart}/>

      {/* Equivalencies */}
      <div style={{ background:C.white, borderRadius:18, padding:'22px', border:`1.5px solid ${C.card}` }}>
        <p style={{ fontFamily:F.b, fontWeight:700, fontSize:15, color:C.text, margin:'0 0 16px' }}>What Your CO₂ Equals</p>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:12 }}>
          {[
            { icon:'🌳', value:treesYr, unit:'trees/yr', desc:'needed to offset your tracked footprint' },
            { icon:'🚗', value:carKm, unit:'km', desc:'equivalent car travel avoided by choosing eco products' },
            { icon:'✈️', value:`${flightPct}%`, unit:'of a short flight', desc:'is your total tracked CO₂ relative to one 100 kg flight' },
          ].map(e => (
            <div key={e.unit} style={{ background:C.bg, borderRadius:14, padding:'16px', textAlign:'center' }}>
              <span style={{ fontSize:32 }}>{e.icon}</span>
              <p style={{ fontFamily:F.h, fontWeight:800, fontSize:22, color:C.primary, margin:'8px 0 2px' }}>{e.value}</p>
              <p style={{ fontFamily:F.b, fontSize:11, fontWeight:600, color:C.text, margin:'0 0 4px' }}>{e.unit}</p>
              <p style={{ fontFamily:F.b, fontSize:10, color:C.muted, margin:0, lineHeight:1.4 }}>{e.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Carbon label breakdown */}
      {Object.keys(labelCounts).length > 0 && (
        <div style={{ background:C.white, borderRadius:18, padding:'22px', border:`1.5px solid ${C.card}` }}>
          <p style={{ fontFamily:F.b, fontWeight:700, fontSize:15, color:C.text, margin:'0 0 14px' }}>Products by Carbon Label</p>
          <div style={{ display:'flex', flexDirection:'column', gap:10 }}>
            {[['LOW','#2E7D32','#E8F5E9'],['MEDIUM','#1565C0','#E3F2FD'],['HIGH','#E65100','#FFF3E0']].map(([lbl,col,bg]) => {
              const count = labelCounts[lbl] || 0;
              const total = Object.values(labelCounts).reduce((a,b)=>a+b,0);
              const pct = total ? Math.round(count/total*100) : 0;
              return (
                <div key={lbl}>
                  <div style={{ display:'flex', justifyContent:'space-between', marginBottom:5 }}>
                    <span style={{ fontFamily:F.b, fontSize:12, color:col, fontWeight:600 }}>{lbl} Carbon</span>
                    <span style={{ fontFamily:F.b, fontSize:12, color:C.muted }}>{count} item{count!==1?'s':''} ({pct}%)</span>
                  </div>
                  <div style={{ height:8, background:C.card, borderRadius:99, overflow:'hidden' }}>
                    <div style={{ height:'100%', width:`${pct}%`, background:col, borderRadius:99, transition:'width 0.6s ease' }}/>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

// ── ADDRESSES SECTION ─────────────────────────────────────────────────────────
const ADDR_KEY = 'ecobuy_addresses';

function AddressesSection({ userName }) {
  const [addresses, setAddresses] = useState(() => {
    try { return JSON.parse(localStorage.getItem(ADDR_KEY) || '[]'); } catch { return []; }
  });
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ label:'Home', name: userName||'', street:'', city:'', state:'', phone:'' });
  const [saved, setSaved] = useState(false);

  const saveAddr = () => {
    if (!form.street.trim() || !form.city.trim()) return;
    const next = [...addresses, { ...form, id: Date.now() }];
    setAddresses(next);
    try { localStorage.setItem(ADDR_KEY, JSON.stringify(next)); } catch {}
    setShowForm(false);
    setForm({ label:'Home', name: userName||'', street:'', city:'', state:'', phone:'' });
  };

  const removeAddr = (id) => {
    const next = addresses.filter(a=>a.id!==id);
    setAddresses(next);
    try { localStorage.setItem(ADDR_KEY, JSON.stringify(next)); } catch {}
  };

  const inp = { fontFamily:F.b, fontSize:13, padding:'9px 13px', borderRadius:10, border:`1.5px solid ${C.border}`, outline:'none', background:C.white, width:'100%', boxSizing:'border-box', color:C.text };

  return (
    <div style={{ display:'flex', flexDirection:'column', gap:16 }}>
      <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between' }}>
        <h2 style={{ fontFamily:F.h, fontWeight:800, fontSize:22, color:C.text, margin:0 }}>Saved Addresses</h2>
        {!showForm && (
          <button onClick={()=>setShowForm(true)} style={{ display:'flex', alignItems:'center', gap:6, padding:'8px 16px', background:C.primary, color:'#fff', border:'none', borderRadius:99, cursor:'pointer', fontFamily:F.b, fontSize:12, fontWeight:600 }}>
            <Plus size={13}/> Add Address
          </button>
        )}
      </div>

      {showForm && (
        <div style={{ background:C.white, borderRadius:18, padding:'22px', border:`1.5px solid ${C.card}` }}>
          <p style={{ fontFamily:F.b, fontWeight:700, fontSize:14, color:C.text, margin:'0 0 16px' }}>New Address</p>
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:12 }}>
            <div style={{ gridColumn:'1/-1' }}>
              <p style={{ fontFamily:F.b, fontSize:11, fontWeight:600, color:C.muted, margin:'0 0 5px', textTransform:'uppercase', letterSpacing:.6 }}>Label</p>
              <div style={{ display:'flex', gap:7 }}>
                {['Home','Work','Other'].map(l=>(
                  <button key={l} onClick={()=>setForm(f=>({...f,label:l}))} style={{ padding:'6px 14px', borderRadius:99, border:`1.5px solid ${form.label===l?C.primary:C.border}`, background:form.label===l?C.light:C.white, color:form.label===l?C.primary:C.muted, fontFamily:F.b, fontSize:12, fontWeight:600, cursor:'pointer' }}>{l}</button>
                ))}
              </div>
            </div>
            {[
              { key:'name',   label:'Full Name',     col:'1/-1' },
              { key:'street', label:'Street Address', col:'1/-1' },
              { key:'city',   label:'City',           col:'1/2' },
              { key:'state',  label:'State',          col:'2/3' },
              { key:'phone',  label:'Phone Number',   col:'1/-1' },
            ].map(f=>(
              <div key={f.key} style={{ gridColumn:f.col }}>
                <p style={{ fontFamily:F.b, fontSize:11, fontWeight:600, color:C.muted, margin:'0 0 5px', textTransform:'uppercase', letterSpacing:.6 }}>{f.label}</p>
                <input style={inp} value={form[f.key]} onChange={e=>setForm(p=>({...p,[f.key]:e.target.value}))} placeholder={f.label}/>
              </div>
            ))}
          </div>
          <div style={{ display:'flex', gap:10, marginTop:16 }}>
            <button onClick={saveAddr} style={{ display:'flex', alignItems:'center', gap:6, padding:'10px 20px', background:C.primary, color:'#fff', border:'none', borderRadius:10, cursor:'pointer', fontFamily:F.b, fontSize:13, fontWeight:600 }}>
              <Check size={14}/> Save Address
            </button>
            <button onClick={()=>setShowForm(false)} style={{ padding:'10px 16px', background:C.bg, color:C.muted, border:`1.5px solid ${C.border}`, borderRadius:10, cursor:'pointer', fontFamily:F.b, fontSize:13 }}>
              Cancel
            </button>
          </div>
        </div>
      )}

      {!addresses.length && !showForm
        ? <EmptyState icon="📍" title="No addresses saved" desc="Save a delivery address for faster checkout."/>
        : addresses.map(addr=>(
          <div key={addr.id} style={{ background:C.white, borderRadius:16, padding:'16px 18px', border:`1.5px solid ${C.card}`, display:'flex', alignItems:'flex-start', gap:14 }}>
            <div style={{ width:40, height:40, borderRadius:11, background:C.light, display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
              <MapPin size={18} color={C.primary}/>
            </div>
            <div style={{ flex:1, minWidth:0 }}>
              <div style={{ display:'flex', alignItems:'center', gap:7, marginBottom:4 }}>
                <span style={{ fontFamily:F.b, fontSize:10, fontWeight:700, color:C.primary, background:C.light, padding:'2px 8px', borderRadius:99 }}>{addr.label}</span>
                <span style={{ fontFamily:F.b, fontWeight:600, fontSize:13, color:C.text }}>{addr.name}</span>
              </div>
              <p style={{ fontFamily:F.b, fontSize:12, color:C.muted, margin:0, lineHeight:1.6 }}>
                {addr.street}, {addr.city}{addr.state?`, ${addr.state}`:''}{addr.phone?` · ${addr.phone}`:''}
              </p>
            </div>
            <button onClick={()=>removeAddr(addr.id)} style={{ width:30, height:30, borderRadius:8, border:`1px solid ${C.border}`, background:C.bg, cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
              <X size={13} color={C.muted}/>
            </button>
          </div>
        ))
      }
    </div>
  );
}

// ── SETTINGS SECTION ──────────────────────────────────────────────────────────
function SettingsSection({ user, onNameUpdate }) {
  const [name, setName] = useState(user?.name||'');
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    if (!name.trim()) return;
    onNameUpdate(name.trim());
    setSaved(true);
    setTimeout(()=>setSaved(false), 2500);
  };

  const inp = { fontFamily:F.b, fontSize:13, padding:'10px 14px', borderRadius:10, border:`1.5px solid ${C.border}`, outline:'none', background:C.white, width:'100%', boxSizing:'border-box', color:C.text };

  return (
    <div style={{ display:'flex', flexDirection:'column', gap:16 }}>
      <h2 style={{ fontFamily:F.h, fontWeight:800, fontSize:22, color:C.text, margin:0 }}>Account Settings</h2>

      {/* Profile */}
      <div style={{ background:C.white, borderRadius:18, padding:'22px', border:`1.5px solid ${C.card}` }}>
        <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:18 }}>
          <User size={16} color={C.primary}/>
          <p style={{ fontFamily:F.b, fontWeight:700, fontSize:15, color:C.text, margin:0 }}>Profile Information</p>
        </div>
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:14 }}>
          <div>
            <p style={{ fontFamily:F.b, fontSize:11, fontWeight:600, color:C.muted, margin:'0 0 5px', textTransform:'uppercase', letterSpacing:.6 }}>Full Name</p>
            <input style={inp} value={name} onChange={e=>setName(e.target.value)} placeholder="Your full name"/>
          </div>
          <div>
            <p style={{ fontFamily:F.b, fontSize:11, fontWeight:600, color:C.muted, margin:'0 0 5px', textTransform:'uppercase', letterSpacing:.6 }}>Email Address</p>
            <input style={{ ...inp, background:C.bg, color:C.muted, cursor:'not-allowed' }} value={user?.email||''} readOnly/>
          </div>
          <div style={{ gridColumn:'1/-1' }}>
            <p style={{ fontFamily:F.b, fontSize:11, fontWeight:600, color:C.muted, margin:'0 0 5px', textTransform:'uppercase', letterSpacing:.6 }}>Member Since</p>
            <input style={{ ...inp, background:C.bg, color:C.muted, cursor:'not-allowed' }} value={user?.memberSince || (user?.createdAt ? new Date(user.createdAt).toLocaleDateString('en-NG',{month:'long',year:'numeric'}) : '—')} readOnly/>
          </div>
        </div>
        <div style={{ display:'flex', alignItems:'center', gap:10, marginTop:18 }}>
          <button onClick={handleSave} style={{ display:'flex', alignItems:'center', gap:6, padding:'10px 22px', background:C.primary, color:'#fff', border:'none', borderRadius:10, cursor:'pointer', fontFamily:F.b, fontSize:13, fontWeight:700, transition:'all 0.15s' }}>
            {saved ? <><Check size={14}/> Saved!</> : <><Pencil size={13}/> Save Changes</>}
          </button>
          {saved && <span style={{ fontFamily:F.b, fontSize:12, color:C.primary }}>Your name has been updated.</span>}
        </div>
      </div>

      {/* Password */}
      <div style={{ background:C.white, borderRadius:18, padding:'22px', border:`1.5px solid ${C.card}` }}>
        <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:14 }}>
          <Settings size={16} color={C.primary}/>
          <p style={{ fontFamily:F.b, fontWeight:700, fontSize:15, color:C.text, margin:0 }}>Password & Security</p>
        </div>
        <p style={{ fontFamily:F.b, fontSize:13, color:C.muted, margin:'0 0 14px', lineHeight:1.6 }}>
          Password changes are handled through a secure reset flow. Contact support or use the forgot-password flow on the login page.
        </p>
        <div style={{ display:'inline-flex', alignItems:'center', gap:7, background:C.light, borderRadius:10, padding:'8px 14px' }}>
          <span style={{ fontSize:13 }}>🔒</span>
          <span style={{ fontFamily:F.b, fontSize:12, color:C.primary, fontWeight:600 }}>Your account is secured with JWT authentication.</span>
        </div>
      </div>

      {/* Preferences */}
      <div style={{ background:C.white, borderRadius:18, padding:'22px', border:`1.5px solid ${C.card}` }}>
        <p style={{ fontFamily:F.b, fontWeight:700, fontSize:15, color:C.text, margin:'0 0 14px' }}>Notification Preferences</p>
        {['Order status updates','New eco product alerts','Weekly carbon report','Promotional offers'].map(pref=>(
          <label key={pref} style={{ display:'flex', alignItems:'center', justifyContent:'space-between', padding:'10px 0', borderBottom:`1px solid ${C.card}`, cursor:'pointer' }}>
            <span style={{ fontFamily:F.b, fontSize:13, color:C.text }}>{pref}</span>
            <div style={{ width:36, height:20, borderRadius:99, background:C.primary, position:'relative' }}>
              <div style={{ position:'absolute', top:2, right:2, width:16, height:16, borderRadius:'50%', background:'#fff' }}/>
            </div>
          </label>
        ))}
      </div>
    </div>
  );
}

// ── MAIN DASHBOARD ────────────────────────────────────────────────────────────
export default function Dashboard() {
  const { user: localUser, logout } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const location = useLocation();
  const [activeNav, setActiveNav] = useState(location.state?.nav || 'overview');
  const [user, setUser] = useState(localUser);
  const [orders, setOrders] = useState([]);
  const [carbonChart, setCarbonChart] = useState([]);

  useEffect(()=>{ if(!localUser) navigate('/login'); },[localUser,navigate]);

  useEffect(()=>{
    if(!localUser) return;
    let mounted = true;
    authApi.profile()
      .then(res=>{ const u=res&&(res.user||res); if(mounted&&u) setUser(u); })
      .catch(()=>{});

    orderApi.listMine()
      .then(res=>{
        const list=(res&&(res.orders||res.data))||[];
        if(!mounted) return;
        setOrders(list);
        const months={};
        list.forEach(o=>{
          const d=new Date(o.createdAt||o.date||null);
          const month=d&&!isNaN(d)?d.toLocaleString('default',{month:'short'}):'Unknown';
          months[month]=(months[month]||0)+(o.totalCarbonFootprint||o.co2||0);
        });
        const chart=Object.keys(months).map(m=>({month:m,saved:parseFloat((months[m]||0).toFixed(2))}));
        setCarbonChart(chart.length?chart:[{month:new Date().toLocaleString('default',{month:'short'}),saved:0}]);
      })
      .catch(()=>{});
    return()=>{ mounted=false; };
  },[localUser]);

  if(!localUser) return null;

  const computedBadges=(()=>{
    const totalOrders=orders.length;
    const totalCO2=orders.reduce((s,o)=>s+(o.totalCarbonFootprint||0),0);
    const totalSpend=orders.reduce((s,o)=>s+(o.totalPrice||0),0);
    return [
      {id:1,name:'First Eco Order',icon:'Sprout',  earned:totalOrders>=1},
      {id:2,name:'Carbon Hero',    icon:'Trophy',  earned:totalCO2>=10},
      {id:3,name:'Zero Plastic',   icon:'Recycle', earned:totalOrders>=1},
      {id:4,name:'Tree Planter',   icon:'TreePine',earned:totalOrders>=3},
      {id:5,name:'Eco Veteran',    icon:'Globe',   earned:totalOrders>=5},
      {id:6,name:'Green Champion', icon:'Medal',   earned:totalSpend>=50000},
    ];
  })();

  const displayName = user?.name || localUser?.name || '';

  return (
    <div style={{ background:C.bg, minHeight:'100vh' }}>
      <div className="page-section" style={{ padding:'32px 24px 64px' }}>
        <div style={{ display:'grid', gridTemplateColumns:'220px 1fr', gap:24, alignItems:'flex-start' }}>

          {/* ── Sidebar ── */}
          <div style={{ position:'sticky', top:80, display:'flex', flexDirection:'column', gap:8 }}>
            <div style={{ background:C.white, borderRadius:18, padding:'20px', border:`1.5px solid ${C.card}`, display:'flex', flexDirection:'column', alignItems:'center', gap:10, marginBottom:6 }}>
              <div style={{ width:56, height:56, borderRadius:'50%', background:C.light, color:C.primary, display:'flex', alignItems:'center', justifyContent:'center', fontFamily:F.h, fontWeight:800, fontSize:22 }}>
                {displayName[0]?.toUpperCase() || '?'}
              </div>
              <div style={{ textAlign:'center' }}>
                <p style={{ fontFamily:F.b, fontWeight:700, fontSize:14, color:C.text, margin:'0 0 2px' }}>{displayName}</p>
                <p style={{ fontFamily:F.b, fontSize:11, color:C.muted, margin:0 }}>{user?.email||localUser?.email}</p>
              </div>
              <div style={{ background:C.light, borderRadius:99, padding:'4px 12px', display:'flex', alignItems:'center', gap:5 }}>
                <Leaf size={12} color={C.primary}/>
                <span style={{ fontFamily:F.b, fontSize:10, fontWeight:600, color:C.primary }}>Eco Member</span>
              </div>
            </div>

            <div style={{ background:C.white, borderRadius:18, padding:'10px', border:`1.5px solid ${C.card}` }}>
              {NAV_ITEMS.map(n=>(
                <button key={n.id} onClick={()=>setActiveNav(n.id)} style={{ width:'100%', display:'flex', alignItems:'center', gap:10, padding:'10px 12px', borderRadius:10, border:'none', background:activeNav===n.id?C.light:'transparent', cursor:'pointer', textAlign:'left', marginBottom:2, transition:'all 0.15s' }}>
                  <span style={{ color:activeNav===n.id?C.primary:C.muted }}>{n.icon}</span>
                  <span style={{ fontFamily:F.b, fontSize:13, fontWeight:activeNav===n.id?700:400, color:activeNav===n.id?C.primary:C.text }}>{n.label}</span>
                </button>
              ))}
              <div style={{ borderTop:`1px solid ${C.card}`, marginTop:6, paddingTop:6 }}>
                <button onClick={()=>{ logout(); showToast('You have been signed out. See you soon!', 'info'); navigate('/'); }} style={{ width:'100%', display:'flex', alignItems:'center', gap:10, padding:'10px 12px', borderRadius:10, border:'none', background:'transparent', cursor:'pointer', textAlign:'left' }}>
                  <LogOut size={15} color="#EF5350"/>
                  <span style={{ fontFamily:F.b, fontSize:13, color:'#EF5350' }}>Logout</span>
                </button>
              </div>
            </div>
          </div>

          {/* ── Main content ── */}
          <div style={{ display:'flex', flexDirection:'column', gap:20 }}>

            {/* Welcome banner — shown on all sections */}
            <div style={{ background:'linear-gradient(135deg,#1B5E20,#2E7D32)', borderRadius:20, padding:'24px 28px', color:'#fff', position:'relative', overflow:'hidden' }}>
              <div style={{ position:'absolute', top:-20, right:-20, width:120, height:120, borderRadius:'50%', background:'rgba(255,255,255,0.07)' }}/>
              <div style={{ position:'relative', zIndex:1 }}>
                <p style={{ fontFamily:F.b, fontSize:13, opacity:.8, margin:'0 0 6px' }}>Welcome back, {displayName.split(' ')[0]||'friend'}!</p>
                <h1 style={{ fontFamily:F.h, fontWeight:800, fontSize:26, margin:'0 0 8px', color:'#fff' }}>
                  {activeNav==='overview'&&'Here\'s your sustainability overview'}
                  {activeNav==='orders'&&'Your order history'}
                  {activeNav==='wishlist'&&'Products you\'ve saved'}
                  {activeNav==='impact'&&'Your environmental impact'}
                  {activeNav==='addresses'&&'Your delivery addresses'}
                  {activeNav==='settings'&&'Manage your account'}
                </h1>
                <p style={{ fontFamily:F.b, fontSize:13, opacity:.8, margin:0 }}>
                  Member since {localUser?.memberSince||(new Date(localUser?.createdAt||user?.createdAt||Date.now())).toLocaleDateString()} · {orders.length} eco order{orders.length!==1?'s':''} placed
                </p>
              </div>
            </div>

            {/* ── Overview ── */}
            {activeNav==='overview' && <>
              <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:14 }}>
                <StatCard icon={<Wind size={20}/>} value={`${orders.reduce((s,o)=>s+(o.totalCarbonFootprint||0),0).toFixed(2)} kg`} label="CO₂ Tracked" sub="This account"/>
                <StatCard icon={<Package size={20}/>} value={orders.length} label="Orders Completed" sub="Total" color="#1565C0" bg="#E3F2FD"/>
                <StatCard icon={<Trophy size={20}/>} value={computedBadges.filter(b=>b.earned).length} label="Eco Badges" sub="Earned" color="#F57F17" bg="#FFF8E1"/>
                <StatCard icon={<Wallet size={20}/>} value={`₦${orders.reduce((s,o)=>s+(o.totalPrice||0),0).toLocaleString()}`} label="Spent on Eco" sub="Total"/>
              </div>

              <div style={{ display:'grid', gridTemplateColumns:'1fr 240px', gap:16 }}>
                <CarbonChart data={carbonChart}/>
                <div style={{ background:C.white, borderRadius:18, padding:'22px', border:`1.5px solid ${C.card}`, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', gap:14 }}>
                  <p style={{ fontFamily:F.b, fontWeight:700, fontSize:14, color:C.text, margin:0, textAlign:'center' }}>Your Eco Score</p>
                  <EcoRing grade="A+" size={96}/>
                  <div style={{ textAlign:'center' }}>
                    <p style={{ fontFamily:F.h, fontWeight:700, fontSize:16, color:C.primary, margin:'0 0 4px' }}>Excellent</p>
                    <p style={{ fontFamily:F.b, fontSize:11, color:C.muted, margin:0 }}>Top 5% of EcoBuy shoppers</p>
                  </div>
                </div>
              </div>

              <div style={{ background:C.white, borderRadius:18, padding:'22px', border:`1.5px solid ${C.card}` }}>
                <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:18 }}>
                  <div style={{ display:'flex', alignItems:'center', gap:8 }}>
                    <Trophy size={16} color={C.primary}/>
                    <p style={{ fontFamily:F.b, fontWeight:700, fontSize:15, color:C.text, margin:0 }}>Eco Badges</p>
                  </div>
                  <span style={{ fontFamily:F.b, fontSize:11, color:C.muted }}>{computedBadges.filter(b=>b.earned).length}/{computedBadges.length} earned</span>
                </div>
                <div style={{ display:'grid', gridTemplateColumns:'repeat(6,1fr)', gap:10 }}>
                  {computedBadges.map(badge=>(
                    <div key={badge.id} style={{ display:'flex', flexDirection:'column', alignItems:'center', gap:6, padding:'12px 6px', borderRadius:12, background:badge.earned?C.light:C.bg, border:`1.5px solid ${badge.earned?C.accent:C.border}`, opacity:badge.earned?1:0.5, transition:'all 0.15s' }}>
                      <BadgeIcon name={badge.icon} size={24} color={badge.earned?C.primary:C.muted}/>
                      <p style={{ fontFamily:F.b, fontSize:9, fontWeight:600, color:badge.earned?C.primary:C.muted, textAlign:'center', margin:0, lineHeight:1.3 }}>{badge.name}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div style={{ background:C.white, borderRadius:18, padding:'22px', border:`1.5px solid ${C.card}` }}>
                <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:16 }}>
                  <div style={{ display:'flex', alignItems:'center', gap:8 }}>
                    <Package size={16} color={C.primary}/>
                    <p style={{ fontFamily:F.b, fontWeight:700, fontSize:15, color:C.text, margin:0 }}>Recent Orders</p>
                  </div>
                  <button onClick={()=>setActiveNav('orders')} style={{ fontFamily:F.b, fontSize:12, fontWeight:600, color:C.primary, background:'none', border:'none', cursor:'pointer' }}>View all orders →</button>
                </div>
                <div style={{ display:'flex', flexDirection:'column', gap:10 }}>
                  {orders.slice(0,3).map(order=>(
                    <div key={order._id||order.id} style={{ display:'flex', alignItems:'center', gap:14, padding:'12px 14px', background:C.bg, borderRadius:12 }}>
                      <div style={{ width:40, height:40, borderRadius:10, background:C.light, display:'flex', alignItems:'center', justifyContent:'center' }}>
                        <ShoppingBag size={18} color={C.primary}/>
                      </div>
                      <div style={{ flex:1 }}>
                        <p style={{ fontFamily:F.b, fontWeight:600, fontSize:13, color:C.text, margin:'0 0 2px' }}>{order.products&&order.products[0]&&order.products[0].product?.name?order.products[0].product.name:`Order ${(order._id||'').slice(-6)}`}</p>
                        <p style={{ fontFamily:F.b, fontSize:11, color:C.muted, margin:0 }}>{new Date(order.createdAt||order.date||'').toLocaleDateString()}</p>
                      </div>
                      <div style={{ textAlign:'right' }}>
                        <p style={{ fontFamily:F.h, fontWeight:700, fontSize:14, color:C.text, margin:'0 0 3px' }}>₦{(order.totalPrice||0).toLocaleString()}</p>
                        <span style={{ background:'#E8F5E9', color:'#2E7D32', fontFamily:F.b, fontSize:9, fontWeight:700, padding:'2px 8px', borderRadius:99 }}>{order.status||'—'}</span>
                      </div>
                    </div>
                  ))}
                  {!orders.length && <p style={{ fontFamily:F.b, fontSize:13, color:C.muted, textAlign:'center', padding:'16px 0' }}>No orders yet.</p>}
                </div>
              </div>
            </>}

            {activeNav==='orders'    && <OrdersSection orders={orders}/>}
            {activeNav==='wishlist'  && <WishlistSection/>}
            {activeNav==='impact'    && <ImpactSection orders={orders} carbonChart={carbonChart}/>}
            {activeNav==='addresses' && <AddressesSection userName={displayName}/>}
            {activeNav==='settings'  && (
              <SettingsSection
                user={user||localUser}
                onNameUpdate={name=>{
                  const updated={...(user||localUser||{}), name};
                  setUser(updated);
                  try{ localStorage.setItem('ecobuy_user', JSON.stringify(updated)); }catch{}
                }}
              />
            )}

          </div>
        </div>
      </div>
    </div>
  );
}
