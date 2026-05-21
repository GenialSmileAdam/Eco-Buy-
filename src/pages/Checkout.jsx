import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ChevronRight, Check, Shield, Package, Truck, CreditCard, ClipboardList, CheckSquare, Leaf, Lock, Globe } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { orderApi } from '../services/api';
import { useToast } from '../context/ToastContext';
import { SHIPPING_METHODS } from '../utils/constants';

const C = { primary:'#2E7D32', dark:'#1B5E20', light:'#E8F5E9', text:'#1B1B1B', muted:'#6B7280', border:'#E8E8E0', card:'#F0F0E8', bg:'#F8F7F2', white:'#FFFFFF' };
const F = { h:"'Playfair Display',serif", b:"'DM Sans',sans-serif" };

const STEPS = ['Shipping', 'Payment', 'Review'];

function Label({ children }) {
  return <label style={{ fontFamily:F.b, fontSize:12, fontWeight:600, color:C.text, display:'block', marginBottom:5 }}>{children}</label>;
}
function Input(props) {
  return <input {...props} className="eco-input" style={{ width:'100%', padding:'10px 13px', fontSize:13, ...props.style }} />;
}

export default function Checkout() {
  const { items, subtotal, totalCO2, shipping:freeShipping, ecoFee, clearCart } = useCart();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [step,      setStep]      = useState(0);
  const [shipping,  setShipping]  = useState(0);
  const [payment,   setPayment]   = useState('card');
  const [placed,    setPlaced]    = useState(false);
  const [loading,   setLoading]   = useState(false);
  const [orderError, setOrderError] = useState('');

  const shippingCost = SHIPPING_METHODS[shipping].price;
  const total = subtotal + shippingCost + ecoFee;

  const [addr, setAddr] = useState({ name:'', street:'', city:'', state:'', pin:'', phone:'' });
  const [card, setCard] = useState({ number:'', name:'', expiry:'', cvv:'' });

  const handleOrder = async () => {
    setLoading(true);
    setOrderError('');
    try {
      const products = items.map(item => ({ product: item.id, quantity: item.qty }));
      await orderApi.create(products);
      clearCart();
      showToast('Order placed successfully! Your eco order is confirmed. 🌍');
      setPlaced(true);
    } catch (err) {
      setOrderError(err.message || 'Failed to place order. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (placed) return <OrderSuccess navigate={navigate} />;
  if (!items.length) return (
    <div style={{ display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', minHeight:'60vh', gap:16, textAlign:'center', padding:24 }}>
      <h2 style={{ fontFamily:F.h, fontWeight:800, fontSize:24, color:C.text }}>Your cart is empty</h2>
      <Link to="/shop" style={{ padding:'12px 24px', background:C.primary, color:'#fff', borderRadius:99, fontFamily:F.b, fontSize:13, fontWeight:700, textDecoration:'none' }}>Shop Now</Link>
    </div>
  );

  return (
    <div style={{ background:C.bg, minHeight:'100vh' }}>
      <div className="page-section" style={{ padding:'28px 24px 64px' }}>
        {/* Breadcrumb */}
        <div style={{ display:'flex', gap:5, alignItems:'center', marginBottom:24, fontFamily:F.b, fontSize:12, color:C.muted }}>
          <Link to="/" style={{ color:C.muted, textDecoration:'none' }}>Home</Link><ChevronRight size={12}/>
          <Link to="/cart" style={{ color:C.muted, textDecoration:'none' }}>Cart</Link><ChevronRight size={12}/>
          <span style={{ color:C.primary, fontWeight:500 }}>Checkout</span>
        </div>

        {/* Progress steps */}
        <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:32 }}>
          {STEPS.map((s,i)=>(
            <div key={s} style={{ display:'flex', alignItems:'center', gap:8 }}>
              <div style={{ display:'flex', alignItems:'center', gap:8, cursor:i<=step?'pointer':'default' }} onClick={()=>i<step&&setStep(i)}>
                <div style={{ width:30, height:30, borderRadius:'50%', background:i<step?C.primary:i===step?C.primary:C.card, color:i<=step?'#fff':C.muted, display:'flex', alignItems:'center', justifyContent:'center', fontFamily:F.b, fontWeight:700, fontSize:13, flexShrink:0 }}>
                  {i<step?<Check size={14}/>:i+1}
                </div>
                <span style={{ fontFamily:F.b, fontSize:13, fontWeight:i===step?700:400, color:i===step?C.primary:i<step?C.text:C.muted }}>{s}</span>
              </div>
              {i<STEPS.length-1&&<div style={{ width:40, height:2, background:i<step?C.primary:C.card, borderRadius:99, flexShrink:0, transition:'background 0.3s' }}/>}
            </div>
          ))}
        </div>

        <div style={{ display:'grid', gridTemplateColumns:'1fr 360px', gap:24, alignItems:'flex-start' }}>

          {/* Left: form */}
          <div style={{ background:C.white, borderRadius:20, padding:'28px 28px', border:`1.5px solid ${C.card}` }}>

            {/* Step 0: Shipping */}
            {step===0 && (
              <div>
                <h2 style={{ fontFamily:F.h, fontWeight:800, fontSize:22, color:C.text, marginBottom:22, display:'flex', alignItems:'center', gap:8 }}>
                  <Package size={20} color={C.primary} /> Shipping Address
                </h2>
                <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:14 }}>
                  <div style={{ gridColumn:'1/-1' }}><Label>Full Name</Label><Input value={addr.name} onChange={e=>setAddr(p=>({...p,name:e.target.value}))} placeholder="Amara Obi" /></div>
                  <div style={{ gridColumn:'1/-1' }}><Label>Street Address</Label><Input value={addr.street} onChange={e=>setAddr(p=>({...p,street:e.target.value}))} placeholder="12 Eco Close, Victoria Island" /></div>
                  <div><Label>City</Label><Input value={addr.city} onChange={e=>setAddr(p=>({...p,city:e.target.value}))} placeholder="Lagos" /></div>
                  <div><Label>State</Label><Input value={addr.state} onChange={e=>setAddr(p=>({...p,state:e.target.value}))} placeholder="Lagos State" /></div>
                  <div><Label>PIN Code</Label><Input value={addr.pin} onChange={e=>setAddr(p=>({...p,pin:e.target.value}))} placeholder="100001" /></div>
                  <div><Label>Phone</Label><Input value={addr.phone} onChange={e=>setAddr(p=>({...p,phone:e.target.value}))} placeholder="+234 812 345 6789" /></div>
                </div>

                {/* Shipping method */}
                <div style={{ marginTop:24 }}>
                  <h3 style={{ fontFamily:F.b, fontWeight:700, fontSize:15, color:C.text, marginBottom:14, display:'flex', alignItems:'center', gap:8 }}>
                    <Truck size={16} color={C.primary} /> Delivery Method
                  </h3>
                  {SHIPPING_METHODS.map((m,i)=>(
                    <div key={m.id} onClick={()=>setShipping(i)} style={{ padding:'14px 16px', borderRadius:14, cursor:'pointer', border:`2px solid ${shipping===i?C.primary:C.card}`, background:shipping===i?C.light:C.bg, display:'flex', alignItems:'center', gap:14, marginBottom:8, transition:'all 0.15s' }}>
                      <span style={{ fontSize:22 }}>{m.icon}</span>
                      <div style={{ flex:1 }}>
                        <div style={{ display:'flex', alignItems:'center', gap:7 }}>
                          <span style={{ fontFamily:F.b, fontWeight:600, fontSize:13, color:C.text }}>{m.label}</span>
                          {m.recommended&&<span style={{ background:C.primary, color:'#fff', fontFamily:F.b, fontSize:9, fontWeight:700, padding:'1px 7px', borderRadius:99 }}>RECOMMENDED</span>}
                        </div>
                        <span style={{ fontFamily:F.b, fontSize:11, color:C.muted }}>{m.co2} carbon footprint</span>
                      </div>
                      <span style={{ fontFamily:F.h, fontWeight:700, fontSize:15, color:C.text }}>₦{m.price}</span>
                    </div>
                  ))}
                </div>

                <button onClick={()=>setStep(1)} style={{ width:'100%', padding:'14px', background:C.primary, color:'#fff', border:'none', borderRadius:12, cursor:'pointer', fontFamily:F.b, fontSize:14, fontWeight:700, marginTop:22 }}>
                  Continue to Payment →
                </button>
              </div>
            )}

            {/* Step 1: Payment */}
            {step===1 && (
              <div>
                <h2 style={{ fontFamily:F.h, fontWeight:800, fontSize:22, color:C.text, marginBottom:22, display:'flex', alignItems:'center', gap:8 }}>
                  <CreditCard size={20} color={C.primary} /> Payment Method
                </h2>

                {/* Method selector */}
                <div style={{ display:'flex', gap:8, marginBottom:22 }}>
                  {[{id:'card',label:'Card'},{id:'upi',label:'UPI'},{id:'cod',label:'Cash on Delivery'}].map(m=>(
                    <button key={m.id} onClick={()=>setPayment(m.id)} style={{ flex:1, padding:'10px', border:`2px solid ${payment===m.id?C.primary:C.border}`, borderRadius:10, background:payment===m.id?C.light:'#fff', fontFamily:F.b, fontSize:12, fontWeight:600, color:payment===m.id?C.primary:C.muted, cursor:'pointer', transition:'all 0.15s' }}>
                      {m.label}
                    </button>
                  ))}
                </div>

                {payment==='card' && (
                  <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:14 }}>
                    <div style={{ gridColumn:'1/-1' }}><Label>Card Number</Label><Input value={card.number} onChange={e=>setCard(p=>({...p,number:e.target.value}))} placeholder="1234 5678 9012 3456" /></div>
                    <div style={{ gridColumn:'1/-1' }}><Label>Cardholder Name</Label><Input value={card.name} onChange={e=>setCard(p=>({...p,name:e.target.value}))} placeholder="Amara Obi" /></div>
                    <div><Label>Expiry</Label><Input value={card.expiry} onChange={e=>setCard(p=>({...p,expiry:e.target.value}))} placeholder="MM / YY" /></div>
                    <div><Label>CVV</Label><Input value={card.cvv} onChange={e=>setCard(p=>({...p,cvv:e.target.value}))} placeholder="•••" type="password" /></div>
                  </div>
                )}
                {payment==='upi' && (
                  <div><Label>UPI ID</Label><Input placeholder="yourname@bank" /></div>
                )}
                {payment==='cod' && (
                  <div style={{ background:C.light, borderRadius:12, padding:'14px', display:'flex', gap:10, alignItems:'flex-start' }}>
                    <ClipboardList size={20} color={C.primary} style={{ flexShrink:0, marginTop:1 }} />
                    <div>
                      <p style={{ fontFamily:F.b, fontWeight:600, fontSize:13, color:C.primary, margin:'0 0 4px' }}>Cash on Delivery</p>
                      <p style={{ fontFamily:F.b, fontSize:12, color:C.muted, margin:0 }}>Pay ₦{total.toLocaleString('en-IN')} when your order arrives.</p>
                    </div>
                  </div>
                )}

                <div style={{ display:'flex', gap:10, marginTop:22 }}>
                  <button onClick={()=>setStep(0)} style={{ flex:1, padding:'12px', background:'#fff', color:C.text, border:`1.5px solid ${C.border}`, borderRadius:12, cursor:'pointer', fontFamily:F.b, fontSize:13, fontWeight:600 }}>← Back</button>
                  <button onClick={()=>setStep(2)} style={{ flex:2, padding:'12px', background:C.primary, color:'#fff', border:'none', borderRadius:12, cursor:'pointer', fontFamily:F.b, fontSize:13, fontWeight:700 }}>Review Order →</button>
                </div>
              </div>
            )}

            {/* Step 2: Review */}
            {step===2 && (
              <div>
                <h2 style={{ fontFamily:F.h, fontWeight:800, fontSize:22, color:C.text, marginBottom:20, display:'flex', alignItems:'center', gap:8 }}>
                  <CheckSquare size={20} color={C.primary} /> Review Order
                </h2>
                <div style={{ display:'flex', flexDirection:'column', gap:10, marginBottom:20 }}>
                  {items.map(item=>(
                    <div key={item.id} style={{ display:'flex', gap:12, alignItems:'center', padding:'12px 14px', background:C.bg, borderRadius:12 }}>
                      <img src={item.image} alt={item.name} style={{ width:52, height:52, borderRadius:10, objectFit:'cover', flexShrink:0 }} />
                      <div style={{ flex:1 }}>
                        <p style={{ fontFamily:F.b, fontWeight:600, fontSize:13, color:C.text, margin:'0 0 2px' }}>{item.name}</p>
                        <p style={{ fontFamily:F.b, fontSize:11, color:C.muted, margin:0 }}>Qty: {item.qty}</p>
                      </div>
                      <span style={{ fontFamily:F.h, fontWeight:700, fontSize:15, color:C.text }}>₦{(item.price*item.qty).toLocaleString('en-IN')}</span>
                    </div>
                  ))}
                </div>

                {/* Eco pledge */}
                <div style={{ background:'linear-gradient(135deg,#1B5E20,#2E7D32)', borderRadius:14, padding:'16px 18px', color:'#fff', marginBottom:20 }}>
                  <p style={{ fontFamily:F.h, fontWeight:700, fontSize:14, marginBottom:6, display:'flex', alignItems:'center', gap:6 }}>
                    <Leaf size={14} /> Your Eco Impact
                  </p>
                  <div style={{ display:'flex', gap:16 }}>
                    <div style={{ textAlign:'center' }}>
                      <p style={{ fontFamily:F.h, fontWeight:800, fontSize:20, margin:0 }}>{totalCO2} kg</p>
                      <p style={{ fontFamily:F.b, fontSize:10, opacity:.8, margin:0 }}>CO₂ footprint</p>
                    </div>
                    <div style={{ width:1, background:'rgba(255,255,255,0.2)' }}/>
                    <div style={{ textAlign:'center' }}>
                      <p style={{ fontFamily:F.h, fontWeight:800, fontSize:20, margin:0 }}>{(totalCO2*3.2).toFixed(1)} kg</p>
                      <p style={{ fontFamily:F.b, fontSize:10, opacity:.8, margin:0 }}>CO₂ saved</p>
                    </div>
                    <div style={{ width:1, background:'rgba(255,255,255,0.2)' }}/>
                    <div style={{ textAlign:'center' }}>
                      <p style={{ fontFamily:F.h, fontWeight:800, fontSize:20, margin:0 }}>{((totalCO2*3.2)*0.9).toFixed(1)}</p>
                      <p style={{ fontFamily:F.b, fontSize:10, opacity:.8, margin:0 }}>trees equiv.</p>
                    </div>
                  </div>
                </div>

                {orderError && (
                  <div style={{ background:'#FFEBEE', borderRadius:10, padding:'10px 14px', marginBottom:10 }}>
                    <p style={{ fontFamily:F.b, fontSize:12, color:'#C62828', margin:0 }}>⚠️ {orderError}</p>
                  </div>
                )}
                <div style={{ display:'flex', gap:10 }}>
                  <button onClick={()=>setStep(1)} style={{ flex:1, padding:'12px', background:'#fff', color:C.text, border:`1.5px solid ${C.border}`, borderRadius:12, cursor:'pointer', fontFamily:F.b, fontSize:13, fontWeight:600 }}>← Back</button>
                  <button onClick={handleOrder} disabled={loading} style={{ flex:2, padding:'14px', background:loading?'#A5D6A7':C.primary, color:'#fff', border:'none', borderRadius:12, cursor:loading?'not-allowed':'pointer', fontFamily:F.b, fontSize:14, fontWeight:700, display:'flex', alignItems:'center', justifyContent:'center', gap:8 }}>
                    <Lock size={14} /> {loading?'Placing order…':'Place Order'}
                  </button>
                </div>
                <p style={{ fontFamily:F.b, fontSize:10, color:C.muted, textAlign:'center', marginTop:10, display:'flex', alignItems:'center', justifyContent:'center', gap:5 }}>
                  <Shield size={11}/> SSL encrypted · Secure checkout
                </p>
              </div>
            )}
          </div>

          {/* Right: summary */}
          <div style={{ background:C.white, borderRadius:20, padding:'22px', border:`1.5px solid ${C.card}`, position:'sticky', top:80 }}>
            <h3 style={{ fontFamily:F.h, fontWeight:700, fontSize:17, color:C.text, marginBottom:16 }}>Order Summary</h3>
            <div style={{ display:'flex', flexDirection:'column', gap:10, marginBottom:14 }}>
              {items.map(i=>(
                <div key={i.id} style={{ display:'flex', alignItems:'center', gap:10 }}>
                  <img src={i.image} alt={i.name} style={{ width:48, height:48, borderRadius:10, objectFit:'cover', flexShrink:0 }} />
                  <div style={{ flex:1 }}>
                    <p style={{ fontFamily:F.b, fontSize:12, fontWeight:600, color:C.text, margin:0 }}>{i.name}</p>
                    <p style={{ fontFamily:F.b, fontSize:10, color:C.muted, margin:0 }}>×{i.qty}</p>
                  </div>
                  <span style={{ fontFamily:F.b, fontWeight:600, fontSize:13, color:C.text }}>₦{(i.price*i.qty).toLocaleString('en-IN')}</span>
                </div>
              ))}
            </div>
            <div style={{ borderTop:`1px solid ${C.card}`, paddingTop:14, display:'flex', flexDirection:'column', gap:9 }}>
              {[
                { l:'Subtotal', v:`₦${subtotal.toLocaleString('en-IN')}` },
                { l:'Shipping', v:`₦${shippingCost}`, c: shippingCost===0?C.primary:C.text },
                ...(ecoFee?[{ l:'Eco Packaging', v:'₦20' }]:[]),
              ].map(r=>(
                <div key={r.l} style={{ display:'flex', justifyContent:'space-between' }}>
                  <span style={{ fontFamily:F.b, fontSize:13, color:C.muted }}>{r.l}</span>
                  <span style={{ fontFamily:F.b, fontWeight:600, fontSize:13, color:r.c||C.text }}>{r.v}</span>
                </div>
              ))}
              <div style={{ borderTop:`2px solid ${C.card}`, marginTop:4, paddingTop:12, display:'flex', justifyContent:'space-between', alignItems:'center' }}>
                <span style={{ fontFamily:F.h, fontWeight:700, fontSize:16, color:C.text }}>Total</span>
                <span style={{ fontFamily:F.h, fontWeight:800, fontSize:22, color:C.text }}>₦{total.toLocaleString('en-IN')}</span>
              </div>
            </div>
            {/* Carbon */}
            <div style={{ background:C.light, borderRadius:12, padding:'10px 13px', marginTop:14 }}>
              <p style={{ fontFamily:F.b, fontSize:11, fontWeight:600, color:C.primary, margin:'0 0 4px', display:'flex', alignItems:'center', gap:5 }}>
                <Globe size={12} /> Order Carbon: {totalCO2} kg CO₂
              </p>
              <p style={{ fontFamily:F.b, fontSize:10, color:C.muted, margin:0 }}>{(totalCO2*3.2).toFixed(1)} kg saved vs. conventional</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function OrderSuccess({ navigate }) {
  return (
    <div style={{ display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', minHeight:'70vh', textAlign:'center', gap:20, padding:32 }}>
      <div style={{ width:80, height:80, borderRadius:'50%', background:'#E8F5E9', display:'flex', alignItems:'center', justifyContent:'center' }}>
        <Leaf size={40} color="#2E7D32" />
      </div>
      <h1 style={{ fontFamily:"'Playfair Display',serif", fontWeight:800, fontSize:32, color:'#1B1B1B' }}>Order Placed!</h1>
      <p style={{ fontFamily:"'DM Sans',sans-serif", fontSize:15, color:'#6B7280', maxWidth:400 }}>Thank you for shopping sustainably. Your eco order is confirmed and will be delivered with carbon-offset shipping.</p>
      <div style={{ background:'linear-gradient(135deg,#1B5E20,#2E7D32)', borderRadius:16, padding:'16px 24px', color:'#fff' }}>
        <p style={{ fontFamily:"'DM Sans',sans-serif", fontWeight:600, fontSize:14, margin:0 }}>You helped save the planet today!</p>
      </div>
      <div style={{ display:'flex', gap:12 }}>
        <button onClick={()=>navigate('/dashboard')} style={{ padding:'12px 22px', background:'#2E7D32', color:'#fff', border:'none', borderRadius:99, cursor:'pointer', fontFamily:"'DM Sans',sans-serif", fontSize:13, fontWeight:700 }}>View Dashboard</button>
        <button onClick={()=>navigate('/shop')} style={{ padding:'12px 22px', background:'#fff', color:'#2E7D32', border:'1.5px solid #2E7D32', borderRadius:99, cursor:'pointer', fontFamily:"'DM Sans',sans-serif", fontSize:13, fontWeight:600 }}>Continue Shopping</button>
      </div>
    </div>
  );
}