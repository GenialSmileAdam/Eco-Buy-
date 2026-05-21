import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, X, Check, Shield } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { productApi } from '../services/api';
import { productsFromResponse, getEcoPlaceholder } from '../utils/productMapper';
import { PROMO_CODES } from '../utils/constants';
import { EcoScoreBadge, CarbonBadge } from '../components/common/EcoBadges';

const C = { primary:'#2E7D32', dark:'#1B5E20', light:'#E8F5E9', accent:'#66BB6A', text:'#1B1B1B', muted:'#6B7280', border:'#E8E8E0', card:'#F0F0E8', bg:'#F8F7F2', white:'#FFFFFF', danger:'#EF5350', warn:'#F57F17' };
const F = { h:"'Playfair Display',serif", b:"'DM Sans',sans-serif" };

function AnimNum({ value, prefix='₦', decimals=0 }) {
  const [d,setD] = useState(value);
  const ref = useRef(value);
  useEffect(()=>{
    const start=ref.current, end=value, dur=400, t0=performance.now();
    const step=(now)=>{ const p=Math.min((now-t0)/dur,1), e=1-Math.pow(1-p,3); setD(start+(end-start)*e); if(p<1)requestAnimationFrame(step); else ref.current=end; };
    requestAnimationFrame(step);
  },[value]);
  return <span>{prefix}{decimals?d.toFixed(decimals):Math.round(d).toLocaleString('en-IN')}</span>;
}

export default function Cart() {
  const { items, removeFromCart, updateQty, toggleEcoPkg, ecoPackaging, subtotal, totalCO2, shipping, ecoFee, addToCart, isInCart } = useCart();
  const [promoInput,   setPromoInput]   = useState('');
  const [appliedPromo, setAppliedPromo] = useState(null);
  const [promoErr,     setPromoErr]     = useState('');
  const [promoOk,      setPromoOk]      = useState(false);
  const [removing,     setRemoving]     = useState(null);
  const [barFill,      setBarFill]      = useState(false);
  const [suggested,    setSuggested]    = useState([]);

  useEffect(() => { setTimeout(()=>setBarFill(true), 400); }, []);

  useEffect(() => {
    let mounted = true;
    productApi.list()
      .then((res) => {
        if (!mounted) return;
        const cartIds = new Set(items.map((item) => item.id));
        setSuggested(productsFromResponse(res).filter((product) => !cartIds.has(product.id)).slice(0, 4));
      })
      .catch(() => {});
    return () => { mounted = false; };
  }, [items]);

  const discountAmt   = appliedPromo ? Math.round(subtotal*appliedPromo.discount) : 0;
  const total         = subtotal + shipping + ecoFee - discountAmt;
  const co2Saved      = parseFloat((totalCO2*3.2).toFixed(2));
  const ecoScore      = totalCO2<1?'A+':totalCO2<2?'A':'B';
  const itemCount     = items.reduce((a,i)=>a+i.qty,0);

  const handleRemove = (id) => {
    setRemoving(id);
    setTimeout(()=>{ removeFromCart(id); setRemoving(null); }, 300);
  };

  const applyPromo = () => {
    const found = PROMO_CODES.find(p=>p.code===promoInput.trim().toUpperCase());
    if(found){ setAppliedPromo(found); setPromoErr(''); setPromoOk(true); setTimeout(()=>setPromoOk(false),2500); }
    else { setPromoErr('Try: ECO10, GREEN20 or SAVE15'); setTimeout(()=>setPromoErr(''),3000); }
  };

  if(!items.length) return (
    <div style={{ display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', minHeight:'65vh', gap:18, textAlign:'center', padding:24, background:C.bg }}>
      <span style={{ fontSize:68 }}>🛒</span>
      <h2 style={{ fontFamily:F.h, fontWeight:800, fontSize:28, color:C.text }}>Your cart is empty</h2>
      <p style={{ fontFamily:F.b, fontSize:14, color:C.muted, maxWidth:300 }}>Add eco-friendly products and track your sustainability impact.</p>
      <Link to="/shop" style={{ padding:'13px 28px', background:C.primary, color:'#fff', borderRadius:99, fontFamily:F.b, fontSize:14, fontWeight:700, textDecoration:'none', boxShadow:'0 4px 16px rgba(46,125,50,0.3)' }}>
        🌿 Shop Eco Products
      </Link>
    </div>
  );

  return (
    <div style={{ background:C.bg, minHeight:'100vh' }}>
      <div className="page-section" style={{ padding:'28px 24px 80px' }}>
        {/* Breadcrumb */}
        <div style={{ display:'flex', alignItems:'center', gap:5, marginBottom:20, fontFamily:F.b, fontSize:12, color:C.muted }}>
          <Link to="/" style={{ color:C.muted, textDecoration:'none' }}>Home</Link><ChevronRight size={12}/>
          <span style={{ color:C.primary, fontWeight:500 }}>Cart ({itemCount})</span>
        </div>

        <h1 style={{ fontFamily:F.h, fontWeight:800, fontSize:'clamp(24px,3vw,38px)', color:C.text, marginBottom:6 }}>Your Cart ({itemCount})</h1>
        <p style={{ fontFamily:F.b, fontSize:13, color:C.muted, marginBottom:22 }}>Every item is carbon-labelled and sustainability verified.</p>

        {/* Carbon banner */}
        <div style={{ background:'linear-gradient(135deg,#F1F8E9,#E8F5E9)', border:`1.5px solid ${C.accent}50`, borderRadius:20, padding:'18px 22px', display:'flex', gap:20, alignItems:'center', flexWrap:'wrap', marginBottom:22 }}>
          {/* Ring */}
          <div style={{ display:'flex', alignItems:'center', gap:14, flexShrink:0 }}>
            <div style={{ position:'relative', width:60, height:60 }}>
              <svg width="60" height="60" style={{ transform:'rotate(-90deg)' }}>
                <circle cx="30" cy="30" r="22" fill="none" stroke="#C8E6C9" strokeWidth="5"/>
                <circle cx="30" cy="30" r="22" fill="none" stroke={C.primary} strokeWidth="5"
                  strokeDasharray={`${2*Math.PI*22}`}
                  strokeDashoffset={barFill?`${2*Math.PI*22*0.03}`:String(2*Math.PI*22)}
                  strokeLinecap="round" style={{ transition:'stroke-dashoffset 1.3s cubic-bezier(.4,0,.2,1)' }}
                />
              </svg>
              <div style={{ position:'absolute', inset:0, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center' }}>
                <span style={{ fontFamily:F.h, fontWeight:800, fontSize:14, color:C.primary, lineHeight:1 }}>{ecoScore}</span>
                <span style={{ fontFamily:F.b, fontSize:7, color:C.primary, fontWeight:600 }}>ORDER</span>
              </div>
            </div>
            <div>
              <p style={{ fontFamily:F.b, fontWeight:700, fontSize:14, color:C.text, margin:0 }}>Eco Order Score</p>
              <p style={{ fontFamily:F.b, fontSize:11, color:C.muted, margin:'2px 0 0' }}>{itemCount} item{itemCount!==1?'s':''}</p>
            </div>
          </div>
          <div style={{ width:1, height:46, background:C.accent, opacity:.3, flexShrink:0 }}/>
          <div style={{ flex:1, minWidth:150 }}>
            <div style={{ display:'flex', justifyContent:'space-between', marginBottom:6 }}>
              <span style={{ fontFamily:F.b, fontSize:11, fontWeight:600, color:C.muted, textTransform:'uppercase', letterSpacing:.8 }}>Carbon Footprint</span>
              <span style={{ fontFamily:F.h, fontWeight:800, fontSize:17, color:C.primary }}>{totalCO2} kg CO₂</span>
            </div>
            <div className="eco-bar" style={{ height:7 }}>
              <div className="eco-bar-fill" style={{ width:barFill?`${Math.min((totalCO2/5)*100,100)}%`:'0%' }}/>
            </div>
            <p style={{ fontFamily:F.b, fontSize:10, color:C.muted, marginTop:5 }}>vs. {(totalCO2*4).toFixed(1)} kg for conventional equivalents</p>
          </div>
          <div style={{ width:1, height:46, background:C.accent, opacity:.3, flexShrink:0 }}/>
          <div style={{ textAlign:'center', flexShrink:0 }}>
            <p style={{ fontFamily:F.h, fontWeight:800, fontSize:24, color:C.dark, margin:'0 0 3px' }}>{co2Saved}</p>
            <p style={{ fontFamily:F.b, fontSize:11, color:C.muted, margin:'0 0 5px' }}>kg CO₂ saved</p>
            <div style={{ background:C.primary, color:'#fff', borderRadius:99, padding:'2px 10px', display:'inline-block' }}>
              <span style={{ fontFamily:F.b, fontSize:9, fontWeight:700 }}>🌳 {(co2Saved*.9).toFixed(1)} trees/yr</span>
            </div>
          </div>
        </div>

        {/* Layout */}
        <div style={{ display:'flex', gap:22, alignItems:'flex-start', flexWrap:'wrap' }}>

          {/* Items */}
          <div style={{ flex:1, minWidth:300, display:'flex', flexDirection:'column', gap:10 }}>
            {/* Column headers */}
            <div style={{ display:'grid', gridTemplateColumns:'2fr .65fr .7fr .65fr 30px', gap:10, padding:'5px 16px', fontFamily:F.b, fontSize:10, fontWeight:700, color:C.muted, textTransform:'uppercase', letterSpacing:.8 }}>
              <span>Product</span><span style={{ textAlign:'center' }}>Price</span><span style={{ textAlign:'center' }}>Qty</span><span style={{ textAlign:'right' }}>Total</span><span/>
            </div>

            {items.map((item,idx)=>(
              <div key={item.id} style={{ background:C.white, borderRadius:18, border:`1.5px solid ${C.card}`, boxShadow:'0 2px 10px rgba(46,125,50,0.04)', padding:'13px 16px', display:'grid', gridTemplateColumns:'2fr .65fr .7fr .65fr 30px', gap:10, alignItems:'center', opacity:removing===item.id?0:1, transform:removing===item.id?'translateX(16px)':'none', transition:'all 0.3s', animationFillMode:'both' }}>
                <div style={{ display:'flex', gap:12, alignItems:'center' }}>
                <div style={{ width:64, height:64, borderRadius:14, overflow:'hidden', flexShrink:0 }}>
                <img src={item.image || getEcoPlaceholder(item.name, item.category)} alt={item.name} onError={e=>{ e.target.onerror=null; e.target.src=getEcoPlaceholder(item.name, item.category); }} style={{ width:'100%', height:'100%', objectFit:'cover' }} />
                </div>
                  <div style={{ flex:1, minWidth:0 }}>
                    <div style={{ display:'flex', gap:3, marginBottom:4, flexWrap:'wrap' }}>
                      <EcoScoreBadge grade={item.ecoScore}/>
                      <CarbonBadge co2={item.co2}/>
                    </div>
                    <p style={{ fontFamily:F.b, fontWeight:700, fontSize:13, color:C.text, margin:'0 0 2px', overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{item.name}</p>
                    <p style={{ fontFamily:F.b, fontSize:10, color:C.muted, margin:0 }}>{item.variant||item.tag}</p>
                  </div>
                </div>
                <div style={{ textAlign:'center' }}><span style={{ fontFamily:F.h, fontWeight:700, fontSize:14, color:C.text }}>₦{Number(item.price).toLocaleString()}</span></div>
                <div style={{ display:'flex', alignItems:'center', justifyContent:'center' }}>
                  <div style={{ display:'flex', alignItems:'center', background:C.bg, border:`1px solid ${C.border}`, borderRadius:9, overflow:'hidden' }}>
                    <button onClick={()=>updateQty(item.id,item.qty-1)} style={{ width:27, height:27, border:'none', background:'transparent', cursor:'pointer', fontSize:15, color:C.muted, fontWeight:700, display:'flex', alignItems:'center', justifyContent:'center' }}>−</button>
                    <span style={{ width:25, textAlign:'center', fontFamily:F.b, fontWeight:700, fontSize:13, color:C.text }}>{item.qty}</span>
                    <button onClick={()=>updateQty(item.id,item.qty+1)} style={{ width:27, height:27, border:'none', background:'transparent', cursor:'pointer', fontSize:15, color:C.primary, fontWeight:700, display:'flex', alignItems:'center', justifyContent:'center' }}>+</button>
                  </div>
                </div>
                <div style={{ textAlign:'right' }}><span style={{ fontFamily:F.h, fontWeight:800, fontSize:15, color:C.text }}>₦{(item.price*item.qty).toLocaleString('en-IN')}</span></div>
                <button onClick={()=>handleRemove(item.id)} style={{ width:27, height:27, borderRadius:7, border:`1px solid ${C.border}`, background:C.bg, cursor:'pointer', color:C.muted, fontSize:14, display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>×</button>
              </div>
            ))}

            <Link to="/shop" style={{ fontFamily:F.b, fontSize:13, fontWeight:600, color:C.primary, textDecoration:'none', paddingTop:4 }}>← Continue Shopping</Link>

            {/* Suggested */}
            {suggested.length > 0 && (
              <div style={{ marginTop:20 }}>
                <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:14 }}>
                  <span style={{ fontFamily:F.h, fontWeight:700, fontSize:16, color:C.text }}>🌱 Pair With</span>
                  <span style={{ fontFamily:F.b, fontSize:10, color:C.muted, background:C.card, padding:'2px 8px', borderRadius:99 }}>Eco recommended</span>
                </div>
                <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(140px,1fr))', gap:10 }}>
                  {suggested.slice(0,4).map(p=>(
                    <div key={p.id} style={{ background:C.white, borderRadius:14, overflow:'hidden', border:`1.5px solid ${C.card}`, boxShadow:'0 2px 8px rgba(46,125,50,0.05)' }}>
                      <div style={{ height:80, overflow:'hidden', borderRadius:'12px 12px 0 0' }}>
                      <img src={p.image || getEcoPlaceholder(p.name, p.category)} alt={p.name} onError={e=>{ e.target.onerror=null; e.target.src=getEcoPlaceholder(p.name, p.category); }} style={{ width:'100%', height:'100%', objectFit:'cover' }} />
                      </div>
                      <div style={{ padding:'9px 11px' }}>
                        <EcoScoreBadge grade={p.ecoScore}/>
                        <p style={{ fontFamily:F.b, fontWeight:600, fontSize:11, color:C.text, margin:'5px 0 6px' }}>{p.name}</p>
                        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between' }}>
                          <span style={{ fontFamily:F.h, fontWeight:700, fontSize:13, color:C.text }}>₦{Number(p.price).toLocaleString()}</span>
                          <button onClick={()=>addToCart(p)} style={{ padding:'3px 9px', borderRadius:99, border:'none', cursor:'pointer', background:isInCart(p.id)?C.primary:C.light, color:isInCart(p.id)?'#fff':C.primary, fontFamily:F.b, fontSize:9, fontWeight:700 }}>
                            {isInCart(p.id)?'✓':'+Add'}
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Summary sidebar */}
          <div style={{ width:310, flexShrink:0, display:'flex', flexDirection:'column', gap:14 }}>
            {/* Eco Packaging */}
            <div onClick={toggleEcoPkg} style={{ background:ecoPackaging?C.light:C.white, border:`2px solid ${ecoPackaging?C.primary:C.card}`, borderRadius:16, padding:'14px', cursor:'pointer', transition:'all 0.2s' }}>
              <div style={{ display:'flex', alignItems:'flex-start', gap:11 }}>
                <div style={{ width:42, height:42, borderRadius:11, background:ecoPackaging?C.primary:C.card, display:'flex', alignItems:'center', justifyContent:'center', fontSize:20, transition:'all 0.2s', flexShrink:0 }}>♻️</div>
                <div style={{ flex:1 }}>
                  <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between' }}>
                    <span style={{ fontFamily:F.b, fontWeight:700, fontSize:13, color:C.text }}>Eco Packaging</span>
                    <div style={{ width:34, height:19, borderRadius:99, position:'relative', background:ecoPackaging?C.primary:'#CCC', transition:'background 0.2s', flexShrink:0 }}>
                      <div style={{ position:'absolute', top:2, left:ecoPackaging?16:2, width:15, height:15, borderRadius:'50%', background:'#fff', transition:'left 0.2s' }}/>
                    </div>
                  </div>
                  <p style={{ fontFamily:F.b, fontSize:11, color:C.muted, margin:'2px 0 0' }}>Seed paper wrap · 100% recyclable · +₦20</p>
                  {ecoPackaging&&<div style={{ marginTop:6, background:'#fff', borderRadius:7, padding:'4px 8px', display:'flex', gap:5, alignItems:'center' }}><span style={{ fontSize:11 }}>🌱</span><span style={{ fontFamily:F.b, fontSize:10, color:C.primary, fontWeight:600 }}>Saves 0.3 kg extra CO₂</span></div>}
                </div>
              </div>
            </div>

            {/* Promo */}
            <div style={{ background:C.white, borderRadius:16, padding:'15px', border:`1.5px solid ${C.card}` }}>
              <p style={{ fontFamily:F.b, fontWeight:700, fontSize:11, color:C.text, margin:'0 0 10px', textTransform:'uppercase', letterSpacing:.8 }}>🏷️ Promo Code</p>
              {appliedPromo?(
                <div style={{ background:C.light, borderRadius:10, padding:'10px 12px', display:'flex', alignItems:'center', justifyContent:'space-between' }}>
                  <div>
                    <p style={{ fontFamily:F.b, fontWeight:700, fontSize:13, color:C.primary, margin:0 }}>✓ {appliedPromo.code}</p>
                    <p style={{ fontFamily:F.b, fontSize:11, color:C.muted, margin:'2px 0 0' }}>{appliedPromo.label}</p>
                  </div>
                  <button onClick={()=>setAppliedPromo(null)} style={{ background:'none', border:'none', cursor:'pointer', color:C.muted, fontSize:18 }}>×</button>
                </div>
              ):(
                <div style={{ display:'flex', gap:7 }}>
                  <input className="eco-input" placeholder="Try ECO10 or GREEN20" value={promoInput} onChange={e=>setPromoInput(e.target.value)} onKeyDown={e=>e.key==='Enter'&&applyPromo()} style={{ flex:1, padding:'8px 11px', fontSize:12 }}/>
                  <button onClick={applyPromo} style={{ padding:'8px 13px', background:C.primary, color:'#fff', border:'none', borderRadius:9, cursor:'pointer', fontFamily:F.b, fontSize:12, fontWeight:600 }}>Apply</button>
                </div>
              )}
              {promoErr&&<p style={{ fontFamily:F.b, fontSize:11, color:C.danger, margin:'5px 0 0' }}>{promoErr}</p>}
              {promoOk &&<p style={{ fontFamily:F.b, fontSize:11, color:C.primary, margin:'5px 0 0' }}>✓ Promo applied!</p>}
            </div>

            {/* Order summary */}
            <div style={{ background:C.white, borderRadius:16, padding:'20px', border:`1.5px solid ${C.card}` }}>
              <p style={{ fontFamily:F.h, fontWeight:700, fontSize:17, color:C.text, marginBottom:16 }}>Order Summary</p>
              <div style={{ display:'flex', flexDirection:'column', gap:10 }}>
                {[
                  { l:`Subtotal (${itemCount} items)`, v:`₦${subtotal.toLocaleString('en-IN')}` },
                  { l:'Shipping', v:shipping===0?'FREE 🎉':`₦${shipping}`, c:shipping===0?C.primary:C.text },
                  ...(ecoPackaging?[{ l:'Eco Packaging ♻️', v:'₦20' }]:[]),
                  ...(appliedPromo?[{ l:`Discount (${appliedPromo.code})`, v:`−₦${discountAmt.toLocaleString('en-IN')}`, c:C.primary }]:[]),
                ].map(r=>(
                  <div key={r.l} style={{ display:'flex', justifyContent:'space-between' }}>
                    <span style={{ fontFamily:F.b, fontSize:13, color:C.muted }}>{r.l}</span>
                    <span style={{ fontFamily:F.b, fontWeight:600, fontSize:13, color:r.c||C.text }}>{r.v}</span>
                  </div>
                ))}
              </div>

              {subtotal<1000&&(
                <div style={{ background:'#FFF8E1', borderRadius:9, padding:'8px 11px', margin:'12px 0', display:'flex', alignItems:'center', gap:6 }}>
                  <span style={{ fontSize:13 }}>🚚</span>
                  <span style={{ fontFamily:F.b, fontSize:11, color:C.warn }}>Add ₦{1000-subtotal} more for <strong>free shipping</strong></span>
                </div>
              )}

              <div style={{ borderTop:`2px solid ${C.card}`, margin:'14px 0 12px', paddingTop:12, display:'flex', justifyContent:'space-between', alignItems:'center' }}>
                <span style={{ fontFamily:F.h, fontWeight:700, fontSize:16, color:C.text }}>Total</span>
                <span style={{ fontFamily:F.h, fontWeight:800, fontSize:22, color:C.text }}><AnimNum value={total}/></span>
              </div>

              <p style={{ fontFamily:F.b, fontSize:10, color:C.muted, margin:'0 0 12px' }}>Incl. taxes · All prices in Naira (₦)</p>

              {/* Carbon */}
              <div style={{ background:C.light, borderRadius:12, padding:'10px 13px', marginBottom:14 }}>
                <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:7 }}>
                  <span style={{ fontFamily:F.b, fontSize:11, fontWeight:600, color:C.primary }}>🌍 Carbon Impact</span>
                </div>
                <div style={{ display:'flex', justifyContent:'space-around' }}>
                  <div style={{ textAlign:'center' }}>
                    <p style={{ fontFamily:F.h, fontWeight:700, fontSize:16, color:C.primary, margin:0 }}><AnimNum value={totalCO2} prefix="" decimals={2}/></p>
                    <p style={{ fontFamily:F.b, fontSize:9, color:C.muted, margin:0 }}>kg CO₂</p>
                  </div>
                  <div style={{ width:1, background:`${C.accent}50` }}/>
                  <div style={{ textAlign:'center' }}>
                    <p style={{ fontFamily:F.h, fontWeight:700, fontSize:16, color:C.dark, margin:0 }}><AnimNum value={co2Saved} prefix="" decimals={2}/></p>
                    <p style={{ fontFamily:F.b, fontSize:9, color:C.muted, margin:0 }}>kg saved</p>
                  </div>
                </div>
              </div>

              <Link to="/checkout">
                <button style={{ width:'100%', padding:'14px 0', background:C.primary, color:'#fff', border:'none', borderRadius:13, cursor:'pointer', fontFamily:F.b, fontWeight:700, fontSize:14, display:'flex', alignItems:'center', justifyContent:'center', gap:8, boxShadow:'0 4px 18px rgba(46,125,50,0.3)' }}>
                  <Shield size={14}/> Proceed to Checkout
                </button>
              </Link>
              <p style={{ fontFamily:F.b, fontSize:10, color:C.muted, textAlign:'center', marginTop:10 }}>🔒 SSL encrypted · Secure checkout</p>
              <div style={{ display:'flex', gap:5, justifyContent:'center', marginTop:7 }}>
                {['💳 Card','🏦 Bank Transfer','💸 Flutterwave','📲 Paystack'].map(p=>(
                  <span key={p} style={{ fontFamily:F.b, fontSize:8, color:C.muted, background:C.card, padding:'2px 5px', borderRadius:5 }}>{p}</span>
                ))}
              </div>
            </div>

            {/* Greener tip */}
            <div style={{ background:'linear-gradient(135deg,#1B5E20,#2E7D32)', borderRadius:16, padding:'16px 18px', color:'#fff', position:'relative', overflow:'hidden' }}>
              <div style={{ position:'absolute', top:-14, right:-14, width:70, height:70, borderRadius:'50%', background:'rgba(255,255,255,0.07)' }}/>
              <p style={{ fontFamily:F.h, fontWeight:700, fontSize:14, marginBottom:6, position:'relative' }}>🌿 Make It Greener</p>
              <p style={{ fontFamily:F.b, fontSize:11, opacity:.85, lineHeight:1.6, margin:'0 0 10px', position:'relative' }}>Enable Eco Packaging to reduce your order's footprint by 0.3 kg CO₂.</p>
              <div style={{ display:'flex', gap:7, position:'relative', flexWrap:'wrap' }}>
                <div style={{ background:'rgba(255,255,255,0.15)', borderRadius:99, padding:'3px 10px', fontFamily:F.b, fontSize:10, fontWeight:600 }}>💨 −0.3 kg CO₂</div>
                <div style={{ background:'rgba(255,255,255,0.15)', borderRadius:99, padding:'3px 10px', fontFamily:F.b, fontSize:10, fontWeight:600 }}>🌱 Seed wrap</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
