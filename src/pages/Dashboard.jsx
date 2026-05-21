import { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  LayoutDashboard, Package, Heart, Globe, MapPin, Settings, LogOut,
  Leaf, Wind, Trophy, Wallet, ShoppingBag,
  Sprout, Recycle, TreePine, Medal
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { orderApi, authApi } from '../services/api';
import { EcoRing } from '../components/common/EcoBadges';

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

const BADGE_ICONS = { Sprout, Trophy, Recycle, TreePine, Globe, Medal };

function BadgeIcon({ name, size = 24, color = 'currentColor' }) {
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

function CarbonChart({ data = [] }) {
  const [active, setActive] = useState(null);
  const chart = data.length ? data : [{ month: 'Jan', saved: 0 }];
  const max = Math.max(1, ...chart.map(d => d.saved));
  const total = chart.reduce((sum, item) => sum + item.saved, 0).toFixed(2);
  return (
    <div style={{ background:C.white, borderRadius:18, padding:'22px', border:`1.5px solid ${C.card}`, boxShadow:'0 2px 12px rgba(46,125,50,0.06)' }}>
      <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:20 }}>
        <div>
          <p style={{ fontFamily:F.b, fontWeight:700, fontSize:15, color:C.text, margin:'0 0 2px' }}>Carbon Savings</p>
          <p style={{ fontFamily:F.b, fontSize:12, color:C.muted, margin:0 }}>Monthly CO₂ saved (kg)</p>
        </div>
        <span style={{ fontFamily:F.h, fontWeight:800, fontSize:22, color:C.primary }}>{total} kg total</span>
      </div>
      <div style={{ display:'flex', gap:10, alignItems:'flex-end', height:120 }}>
        {chart.map((d,i)=>(
          <div key={d.month} style={{ flex:1, display:'flex', flexDirection:'column', alignItems:'center', gap:6 }}>
            <span style={{ fontFamily:F.b, fontSize:10, color:active===i?C.primary:C.muted, fontWeight:active===i?700:400 }}>{d.saved}</span>
            <div onMouseEnter={()=>setActive(i)} onMouseLeave={()=>setActive(null)} style={{ width:'100%', borderRadius:'6px 6px 0 0', background:active===i?C.primary:C.accent, transition:'background 0.15s', cursor:'pointer', height:`${(d.saved/max)*100}%`, minHeight:8 }} />
            <span style={{ fontFamily:F.b, fontSize:10, color:C.muted }}>{d.month}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Dashboard() {
  const { user: localUser, logout } = useAuth();
  const navigate = useNavigate();
  const [activeNav, setActiveNav] = useState('overview');
  const [user, setUser] = useState(localUser);
  const [orders, setOrders] = useState([]);
  const [carbonChart, setCarbonChart] = useState([]);

  useEffect(() => { if (!localUser) navigate('/login'); }, [localUser, navigate]);

  useEffect(() => {
    if (!localUser) return;
    let mounted = true;
    // refresh profile
    authApi.profile()
      .then(res => {
        const u = res && (res.user || res);
        if (!mounted) return;
        if (u) setUser(u);
      })
      .catch(() => {});

    orderApi.listMine()
      .then(res => {
        const list = (res && (res.orders || res.data)) || [];
        if (!mounted) return;
        setOrders(list);
        // build a simple monthly carbon chart
        const months = {};
        list.forEach(o => {
          const d = new Date(o.createdAt || o.date || null);
          const month = d && !isNaN(d) ? d.toLocaleString('default',{month:'short'}) : 'Unknown';
          months[month] = (months[month] || 0) + (o.totalCarbonFootprint || o.co2 || 0);
        });
        const chart = Object.keys(months).map(m => ({ month: m, saved: parseFloat((months[m]||0).toFixed(2)) }));
        setCarbonChart(chart.length ? chart : [{ month: new Date().toLocaleString('default',{month:'short'}), saved: 0 }]);
      })
      .catch(() => {});

    return () => { mounted = false; };
  }, [localUser]);

  if (!localUser) return null;

  const computedBadges = (() => {
    const totalOrders = orders.length;
    const totalCO2 = orders.reduce((s,o) => s + (o.totalCarbonFootprint || 0), 0);
    const totalSpend = orders.reduce((s,o) => s + (o.totalPrice || 0), 0);
    return [
      { id:1, name:'First Eco Order', icon:'Sprout',   earned: totalOrders >= 1 },
      { id:2, name:'Carbon Hero',     icon:'Trophy',   earned: totalCO2 >= 10 },
      { id:3, name:'Zero Plastic',    icon:'Recycle',  earned: totalOrders >= 1 },
      { id:4, name:'Tree Planter',    icon:'TreePine', earned: totalOrders >= 3 },
      { id:5, name:'Eco Veteran',     icon:'Globe',    earned: totalOrders >= 5 },
      { id:6, name:'Green Champion',  icon:'Medal',    earned: totalSpend >= 50000 },
    ];
  })();

  return (
    <div style={{ background:C.bg, minHeight:'100vh' }}>
      <div className="page-section" style={{ padding:'32px 24px 64px' }}>
        <div style={{ display:'grid', gridTemplateColumns:'220px 1fr', gap:24, alignItems:'flex-start' }}>

          {/* Sidebar nav */}
          <div style={{ position:'sticky', top:80, display:'flex', flexDirection:'column', gap:8 }}>
            <div style={{ background:C.white, borderRadius:18, padding:'20px', border:`1.5px solid ${C.card}`, display:'flex', flexDirection:'column', alignItems:'center', gap:10, marginBottom:6 }}>
              <div style={{ width:56, height:56, borderRadius:'50%', background:C.light, color:C.primary, display:'flex', alignItems:'center', justifyContent:'center', fontFamily:F.h, fontWeight:800, fontSize:22 }}>
                {localUser?.avatar || (localUser?.name||'')[0]}
              </div>
              <div style={{ textAlign:'center' }}>
                <p style={{ fontFamily:F.b, fontWeight:700, fontSize:14, color:C.text, margin:'0 0 2px' }}>{localUser?.name || user?.name}</p>
                <p style={{ fontFamily:F.b, fontSize:11, color:C.muted, margin:0 }}>{localUser?.email || user?.email}</p>
              </div>
              <div style={{ background:C.light, borderRadius:99, padding:'4px 12px', display:'flex', alignItems:'center', gap:5 }}>
                <Leaf size={12} color={C.primary} />
                <span style={{ fontFamily:F.b, fontSize:10, fontWeight:600, color:C.primary }}>Eco Member</span>
              </div>
            </div>

            <div style={{ background:C.white, borderRadius:18, padding:'10px', border:`1.5px solid ${C.card}` }}>
              {NAV_ITEMS.map(n=>(
                <button key={n.id} onClick={()=>setActiveNav(n.id)} style={{ width:'100%', display:'flex', alignItems:'center', gap:10, padding:'10px 12px', borderRadius:10, border:'none', background:activeNav===n.id?C.light:'transparent', cursor:'pointer', textAlign:'left', marginBottom:2, transition:'all 0.15s', color:activeNav===n.id?C.primary:C.text }}>
                  {n.icon}
                  <span style={{ fontFamily:F.b, fontSize:13, fontWeight:activeNav===n.id?700:400, color:activeNav===n.id?C.primary:C.text }}>{n.label}</span>
                </button>
              ))}
              <div style={{ borderTop:`1px solid ${C.card}`, marginTop:6, paddingTop:6 }}>
                <button onClick={()=>{logout();navigate('/');}} style={{ width:'100%', display:'flex', alignItems:'center', gap:10, padding:'10px 12px', borderRadius:10, border:'none', background:'transparent', cursor:'pointer', textAlign:'left' }}>
                  <LogOut size={15} color="#EF5350" />
                  <span style={{ fontFamily:F.b, fontSize:13, color:'#EF5350' }}>Logout</span>
                </button>
              </div>
            </div>
          </div>

          {/* Main content */}
          <div style={{ display:'flex', flexDirection:'column', gap:20 }}>
            <div style={{ background:'linear-gradient(135deg,#1B5E20,#2E7D32)', borderRadius:20, padding:'24px 28px', color:'#fff', position:'relative', overflow:'hidden' }}>
              <div style={{ position:'absolute', top:-20, right:-20, width:120, height:120, borderRadius:'50%', background:'rgba(255,255,255,0.07)' }}/>
              <div style={{ position:'relative', zIndex:1 }}>
                <p style={{ fontFamily:F.b, fontSize:13, opacity:.8, margin:'0 0 6px' }}>Welcome back, {(localUser?.name||user?.name||'').split(' ')[0] || 'friend'}!</p>
                <h1 style={{ fontFamily:F.h, fontWeight:800, fontSize:26, margin:'0 0 8px', color:'#fff' }}>Here's your sustainability overview</h1>
                <p style={{ fontFamily:F.b, fontSize:13, opacity:.8, margin:0 }}>Member since {localUser?.memberSince || (new Date(localUser?.createdAt || user?.createdAt || Date.now())).toLocaleDateString()} · {orders.length} eco orders placed</p>
              </div>
            </div>

            <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:14 }}>
              <StatCard icon={<Wind size={20}/>} value={`${orders.reduce((s,o)=>s+(o.totalCarbonFootprint||0),0).toFixed(2)} kg`} label="CO₂ Saved" sub="This account" />
              <StatCard icon={<Package size={20}/>} value={orders.length} label="Orders Completed" sub="Total" color="#1565C0" bg="#E3F2FD" />
              <StatCard icon={<Trophy size={20}/>} value={computedBadges.filter(b=>b.earned).length} label="Eco Badges" sub="Earned" color="#F57F17" bg="#FFF8E1" />
              <StatCard icon={<Wallet size={20}/>} value={`₦${orders.reduce((s,o)=>s+(o.totalPrice||0),0).toLocaleString('en-IN')}`} label="Spent on Eco Products" sub="Total" />
            </div>

            <div style={{ display:'grid', gridTemplateColumns:'1fr 240px', gap:16 }}>
              <CarbonChart data={carbonChart} />
              <div style={{ background:C.white, borderRadius:18, padding:'22px', border:`1.5px solid ${C.card}`, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', gap:14 }}>
                <p style={{ fontFamily:F.b, fontWeight:700, fontSize:14, color:C.text, margin:0, textAlign:'center' }}>Your Eco Score</p>
                <EcoRing grade="A+" size={96} />
                <div style={{ textAlign:'center' }}>
                  <p style={{ fontFamily:F.h, fontWeight:700, fontSize:16, color:C.primary, margin:'0 0 4px' }}>Excellent</p>
                  <p style={{ fontFamily:F.b, fontSize:11, color:C.muted, margin:0 }}>Top 5% of EcoBuy shoppers</p>
                </div>
              </div>
            </div>

            {/* Eco Badges */}
            <div style={{ background:C.white, borderRadius:18, padding:'22px', border:`1.5px solid ${C.card}` }}>
              <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:18 }}>
                <div style={{ display:'flex', alignItems:'center', gap:8 }}>
                  <Trophy size={16} color={C.primary} />
                  <p style={{ fontFamily:F.b, fontWeight:700, fontSize:15, color:C.text, margin:0 }}>Eco Badges</p>
                </div>
                <span style={{ fontFamily:F.b, fontSize:11, color:C.muted }}>{computedBadges.filter(b=>b.earned).length}/{computedBadges.length} earned</span>
              </div>
              <div style={{ display:'grid', gridTemplateColumns:'repeat(6,1fr)', gap:10 }}>
                {computedBadges.map(badge => (
                  <div key={badge.id} style={{ display:'flex', flexDirection:'column', alignItems:'center', gap:6, padding:'12px 6px', borderRadius:12, background:badge.earned?C.light:C.bg, border:`1.5px solid ${badge.earned?C.accent:C.border}`, opacity:badge.earned?1:0.5, transition:'all 0.15s' }}>
                    <BadgeIcon name={badge.icon} size={24} color={badge.earned ? C.primary : C.muted} />
                    <p style={{ fontFamily:F.b, fontSize:9, fontWeight:600, color:badge.earned?C.primary:C.muted, textAlign:'center', margin:0, lineHeight:1.3 }}>{badge.name}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Orders */}
            <div style={{ background:C.white, borderRadius:18, padding:'22px', border:`1.5px solid ${C.card}` }}>
              <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:16 }}>
                <div style={{ display:'flex', alignItems:'center', gap:8 }}>
                  <Package size={16} color={C.primary} />
                  <p style={{ fontFamily:F.b, fontWeight:700, fontSize:15, color:C.text, margin:0 }}>Recent Orders</p>
                </div>
                <button style={{ fontFamily:F.b, fontSize:12, fontWeight:600, color:C.primary, background:'none', border:'none', cursor:'pointer' }}>View all orders →</button>
              </div>
              <div style={{ display:'flex', flexDirection:'column', gap:10 }}>
                {orders.map(order => (
                  <div key={order._id || order.id} style={{ display:'flex', alignItems:'center', gap:14, padding:'12px 14px', background:C.bg, borderRadius:12 }}>
                    <div style={{ width:40, height:40, borderRadius:10, background:C.light, display:'flex', alignItems:'center', justifyContent:'center' }}>
                      <ShoppingBag size={18} color={C.primary} />
                    </div>
                    <div style={{ flex:1 }}>
                      <p style={{ fontFamily:F.b, fontWeight:600, fontSize:13, color:C.text, margin:'0 0 2px' }}>{order.products && order.products[0] && order.products[0].product && order.products[0].product.name ? order.products[0].product.name : `Order ${order._id ? order._id.slice(-6) : ''}`}</p>
                      <p style={{ fontFamily:F.b, fontSize:11, color:C.muted, margin:0 }}>{order._id || order.id} · {new Date(order.createdAt || order.date || '').toLocaleDateString()}</p>
                    </div>
                    <div style={{ textAlign:'right' }}>
                      <p style={{ fontFamily:F.h, fontWeight:700, fontSize:14, color:C.text, margin:'0 0 3px' }}>₦{(order.totalPrice || order.price || 0).toLocaleString()}</p>
                      <span style={{ background:'#E8F5E9', color:'#2E7D32', fontFamily:F.b, fontSize:9, fontWeight:700, padding:'2px 8px', borderRadius:99 }}>{order.status || order.orderStatus || '—'}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
