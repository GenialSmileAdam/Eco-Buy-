import { useState, useMemo, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Search, X, ChevronDown, ChevronRight, LayoutGrid, Rows3, ArrowUpDown, SlidersHorizontal, Check } from 'lucide-react';
import ProductCard from '../components/product/ProductCard';
import SidebarFilter from '../components/filters/SidebarFilter';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { productApi } from '../services/api';
import { productsFromResponse, getEcoPlaceholder } from '../utils/productMapper';
import { SORT_OPTIONS } from '../utils/constants';
import { EcoScoreBadge } from '../components/common/EcoBadges';

const C = { primary:'#2E7D32', dark:'#1B5E20', light:'#E8F5E9', accent:'#66BB6A', text:'#1B1B1B', muted:'#6B7280', border:'#E8E8E0', card:'#F0F0E8', bg:'#F8F7F2', white:'#FFFFFF' };
const F = { h:"'Playfair Display',serif", b:"'DM Sans',sans-serif" };
const PER_PAGE = 12;
const INIT_FILTERS = { categories:[], ecoScores:[], materials:[], priceRange:[0,60000], maxCO2:120, newOnly:false, bestsellerOnly:false };

function Chip({ label, onRemove }) {
  return (
    <span style={{ display:'inline-flex', alignItems:'center', gap:5, background:C.light, color:C.primary, fontFamily:F.b, fontSize:11, fontWeight:600, padding:'3px 10px', borderRadius:99, border:`1px solid ${C.accent}40` }}>
      {label}
      <button onClick={onRemove} style={{ background:'none', border:'none', cursor:'pointer', padding:0, display:'flex' }}><X size={11} color={C.primary}/></button>
    </span>
  );
}

function ListCard({ product }) {
  const { addToCart, isInCart } = useCart();
  const { user } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [imgError, setImgError] = useState(false);
  return (
    <Link to={`/product/${product.id}`} style={{ textDecoration:'none' }}>
      <div style={{ background:C.white, borderRadius:16, border:`1.5px solid ${C.card}`, padding:'14px 18px', display:'flex', gap:14, alignItems:'center', boxShadow:'0 2px 10px rgba(46,125,50,0.05)', transition:'box-shadow 0.2s' }}>
        <div style={{ width:72, height:72, borderRadius:14, background:'linear-gradient(145deg,#F1F8E9,#F8F7F2)', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0, overflow:'hidden' }}>
          <img src={imgError ? getEcoPlaceholder(product.name, product.category) : product.image} alt={product.name} referrerPolicy="no-referrer" onError={()=>setImgError(true)} style={{ width:'100%', height:'100%', objectFit:imgError?'contain':'cover', borderRadius:14 }}/>
        </div>
        <div style={{ flex:1, minWidth:0 }}>
          <div style={{ display:'flex', gap:4, marginBottom:5 }}>
            <span style={{ background:product.badgeColor, color:'#fff', fontFamily:F.b, fontSize:9, fontWeight:700, padding:'1px 7px', borderRadius:99 }}>{product.badge}</span>
            <EcoScoreBadge grade={product.ecoScore}/>
          </div>
          <p style={{ fontFamily:F.b, fontWeight:700, fontSize:14, color:C.text, margin:'0 0 2px', overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{product.name}</p>
          <p style={{ fontFamily:F.b, fontSize:11, color:C.muted, margin:0 }}>{product.tag}</p>
        </div>
        <div style={{ display:'flex', flexDirection:'column', alignItems:'flex-end', gap:8, flexShrink:0 }}>
          <div style={{ display:'flex', alignItems:'baseline', gap:4 }}>
            <span style={{ fontFamily:F.h, fontWeight:700, fontSize:17, color:C.text }}>₦{product.price}</span>
            <span style={{ fontFamily:F.b, fontSize:10, color:'#bbb', textDecoration:'line-through' }}>₦{product.originalPrice}</span>
          </div>
          <button onClick={e=>{ e.preventDefault(); if(!user){navigate('/login',{state:{from:'/shop'}});return;} if(!isInCart(product.id)){showToast(`${product.name} added to cart! 🛒`);} addToCart(product); }} style={{ padding:'6px 14px', borderRadius:99, border:'none', cursor:'pointer', background:isInCart(product.id)?C.primary:C.light, color:isInCart(product.id)?'#fff':C.primary, fontFamily:F.b, fontSize:11, fontWeight:700 }}>
            {isInCart(product.id)?'✓ Added':'+ Add'}
          </button>
        </div>
      </div>
    </Link>
  );
}

function PageBtn({ children, active, disabled, onClick }) {
  return (
    <button onClick={onClick} disabled={disabled} style={{ width:34, height:34, borderRadius:9, border:`1px solid ${active?C.primary:'#E8E8E0'}`, background:active?C.primary:disabled?'#F5F5F5':'#fff', color:active?'#fff':'#555', cursor:disabled?'not-allowed':'pointer', fontFamily:F.b, fontSize:12, fontWeight:600, opacity:disabled?.4:1 }}>
      {children}
    </button>
  );
}

export default function Shop() {
  const [search,setSearch]=useState('');
  const [sort,setSort]=useState('featured');
  const [view,setView]=useState('grid');
  const [page,setPage]=useState(1);
  const [filters,setFilters]=useState(INIT_FILTERS);
  const [mobFilter,setMobFilter]=useState(false);
  const [sortOpen,setSortOpen]=useState(false);
  const sortRef=useRef(null);
  const location=useLocation();

  const [products, setProducts] = useState([]);
  const [loadingApi, setLoadingApi] = useState(true);
  const [apiError, setApiError] = useState('');

  useEffect(()=>{ window.scrollTo(0,0); },[]);

  // Read search/category passed via navigation state (e.g. from Home page)
  useEffect(()=>{
    if(location.state?.searchQuery){
      setSearch(location.state.searchQuery);
    }
    if(location.state?.category){
      setFilters(p=>({...p, categories:[location.state.category]}));
    }
  },[location.state]);

  // Fetch products from backend API and normalize id
  useEffect(() => {
    let mounted = true;
    setLoadingApi(true);
    productApi.list()
      .then((res) => {
        if (!mounted) return;
        setProducts(productsFromResponse(res));
        setLoadingApi(false);
      })
      .catch((err) => {
        if (!mounted) return;
        setApiError(err.message || 'Failed to load products');
        setLoadingApi(false);
      });
    return () => { mounted = false; };
  }, []);

  useEffect(()=>{
    const fn=e=>{ if(sortRef.current&&!sortRef.current.contains(e.target))setSortOpen(false); };
    document.addEventListener('mousedown',fn);
    return()=>document.removeEventListener('mousedown',fn);
  },[]);

  const filtered=useMemo(()=>{
    let r=products;
    if(search.trim()){const q=search.toLowerCase();r=r.filter(p=>p.name.toLowerCase().includes(q)||p.category.toLowerCase().includes(q)||p.tag.toLowerCase().includes(q));}
    if(filters.categories.length)r=r.filter(p=>filters.categories.includes(p.category));
    if(filters.ecoScores.length)r=r.filter(p=>filters.ecoScores.includes(p.ecoScore));
    if(filters.materials.length)r=r.filter(p=>filters.materials.includes(p.material));
    r=r.filter(p=>p.price<=filters.priceRange[1]&&p.co2<=filters.maxCO2);
    if(filters.newOnly)r=r.filter(p=>p.newArrival);
    if(filters.bestsellerOnly)r=r.filter(p=>p.bestseller);
    switch(sort){
      case'price-asc':return[...r].sort((a,b)=>a.price-b.price);
      case'price-desc':return[...r].sort((a,b)=>b.price-a.price);
      case'rating':return[...r].sort((a,b)=>b.rating-a.rating);
      case'eco':{const g={'A+':4,'A':3,'B':2,'C':1};return[...r].sort((a,b)=>(g[b.ecoScore]||0)-(g[a.ecoScore]||0));}
      case'co2':return[...r].sort((a,b)=>a.co2-b.co2);
      case'newest':return[...r].sort((a,b)=>(b.newArrival?1:0)-(a.newArrival?1:0));
      default:return r;
    }
  },[search,filters,sort,products]);

  useEffect(()=>{setPage(1);},[search,filters,sort,products]);

  const pages=Math.ceil(filtered.length/PER_PAGE);
  const paginated=filtered.slice((page-1)*PER_PAGE,page*PER_PAGE);
  const sortLabel=SORT_OPTIONS.find(s=>s.value===sort)?.label||'Featured';

  const activeChips=[
    ...filters.categories.map(c=>({label:c,remove:()=>setFilters(p=>({...p,categories:p.categories.filter(x=>x!==c)}))})),
    ...filters.ecoScores.map(s=>({label:`Score: ${s}`,remove:()=>setFilters(p=>({...p,ecoScores:p.ecoScores.filter(x=>x!==s)}))})),
    ...filters.materials.map(m=>({label:m,remove:()=>setFilters(p=>({...p,materials:p.materials.filter(x=>x!==m)}))})),
    ...(filters.newOnly?[{label:'New Arrivals',remove:()=>setFilters(p=>({...p,newOnly:false}))}]:[]),
    ...(filters.bestsellerOnly?[{label:'Bestsellers',remove:()=>setFilters(p=>({...p,bestsellerOnly:false}))}]:[]),
  ];

  return (
    <div style={{background:C.bg,minHeight:'100vh'}}>
      <div className="page-section" style={{padding:'28px 24px 64px'}}>
        <div style={{display:'flex',alignItems:'center',gap:5,marginBottom:20,fontFamily:F.b,fontSize:12,color:C.muted}}>
          <Link to="/" style={{color:C.muted,textDecoration:'none'}}>Home</Link>
          <ChevronRight size={12}/>
          <span style={{color:C.primary,fontWeight:500}}>Shop</span>
        </div>
        <div style={{display:'flex',alignItems:'flex-end',justifyContent:'space-between',marginBottom:20,flexWrap:'wrap',gap:12}}>
          <div>
            <h1 style={{fontFamily:F.h,fontWeight:800,fontSize:'clamp(22px,3vw,36px)',color:C.text,marginBottom:4}}>Shop All Products</h1>
            <p style={{fontFamily:F.b,fontSize:13,color:C.muted}}>Showing {filtered.length} eco-friendly, carbon-labelled products</p>
          </div>
          <div style={{display:'flex',gap:7,flexWrap:'wrap'}}>
            {[{icon:'🌿',l:'Carbon Labelled'},{icon:'♻️',l:'Eco Verified'},{icon:'💨',l:'Low Emissions'}].map(b=>(
              <div key={b.l} style={{display:'flex',alignItems:'center',gap:5,background:C.light,borderRadius:99,padding:'5px 11px'}}>
                <span style={{fontSize:11}}>{b.icon}</span>
                <span style={{fontFamily:F.b,fontSize:10,fontWeight:600,color:C.primary}}>{b.l}</span>
              </div>
            ))}
          </div>
        </div>
        <div style={{display:'flex',gap:10,marginBottom:activeChips.length?14:20,flexWrap:'wrap',alignItems:'center'}}>
          <div style={{flex:1,minWidth:200,position:'relative',display:'flex',alignItems:'center'}}>
            <Search size={15} color={C.muted} style={{position:'absolute',left:12,pointerEvents:'none'}}/>
            <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search eco products…" className="eco-input" style={{width:'100%',paddingLeft:36,paddingRight:search?36:14,paddingTop:10,paddingBottom:10,fontSize:13}}/>
            {search&&<button onClick={()=>setSearch('')} style={{position:'absolute',right:10,background:'none',border:'none',cursor:'pointer'}}><X size={14} color={C.muted}/></button>}
          </div>
          <button onClick={()=>setMobFilter(true)} className="hide-desktop" style={{display:'flex',alignItems:'center',gap:6,padding:'9px 16px',border:`1.5px solid ${C.border}`,borderRadius:12,background:C.white,cursor:'pointer',fontFamily:F.b,fontSize:12,fontWeight:600,color:C.text}}>
            <SlidersHorizontal size={14} color={C.primary}/> Filters
          </button>
          <div ref={sortRef} style={{position:'relative'}}>
            <button onClick={()=>setSortOpen(v=>!v)} style={{display:'flex',alignItems:'center',gap:8,padding:'9px 16px',border:`1.5px solid ${C.border}`,borderRadius:12,background:C.white,cursor:'pointer',fontFamily:F.b,fontSize:12,fontWeight:500,color:C.text,whiteSpace:'nowrap'}}>
              <ArrowUpDown size={13} color={C.primary}/>
              Sort: <strong>{sortLabel}</strong>
              <ChevronDown size={13} color={C.muted} style={{transform:sortOpen?'rotate(180deg)':'none',transition:'0.15s'}}/>
            </button>
            {sortOpen&&(
              <div style={{position:'absolute',top:'calc(100% + 6px)',right:0,background:C.white,borderRadius:14,padding:6,boxShadow:'0 8px 32px rgba(0,0,0,0.12)',border:`1.5px solid ${C.card}`,zIndex:50,minWidth:200}}>
                {SORT_OPTIONS.map(opt=>(
                  <button key={opt.value} onClick={()=>{setSort(opt.value);setSortOpen(false);}} style={{display:'flex',justifyContent:'space-between',alignItems:'center',width:'100%',padding:'8px 12px',borderRadius:8,border:'none',background:sort===opt.value?C.light:'transparent',color:sort===opt.value?C.primary:'#444',fontFamily:F.b,fontSize:12,fontWeight:sort===opt.value?600:400,cursor:'pointer'}}>
                    {opt.label}{sort===opt.value&&<Check size={11} color={C.primary}/>}
                  </button>
                ))}
              </div>
            )}
          </div>
          <div style={{display:'flex',background:C.white,border:`1.5px solid ${C.border}`,borderRadius:12,overflow:'hidden'}}>
            {[{m:'grid',I:LayoutGrid},{m:'list',I:Rows3}].map(({m,I})=>(
              <button key={m} onClick={()=>setView(m)} style={{padding:'9px 12px',border:'none',cursor:'pointer',background:view===m?C.light:'transparent',color:view===m?C.primary:C.muted,transition:'all 0.15s'}}>
                <I size={16}/>
              </button>
            ))}
          </div>
        </div>
        {activeChips.length>0&&(
          <div style={{display:'flex',gap:6,flexWrap:'wrap',marginBottom:18}}>
            {activeChips.map((c,i)=><Chip key={i} label={c.label} onRemove={c.remove}/>)}
            <button onClick={()=>setFilters(INIT_FILTERS)} style={{fontFamily:F.b,fontSize:11,color:'#E53935',fontWeight:600,background:'#FFEBEE',border:'none',borderRadius:99,padding:'3px 10px',cursor:'pointer'}}>Clear all</button>
          </div>
        )}
        <div style={{display:'flex',gap:22,alignItems:'flex-start'}}>
          <div className="hide-mobile"><SidebarFilter filters={filters} setFilters={setFilters} products={products}/></div>
          {mobFilter&&(
            <div onClick={e=>{if(e.target===e.currentTarget)setMobFilter(false);}} style={{position:'fixed',inset:0,zIndex:300,background:'rgba(0,0,0,0.5)',display:'flex'}}>
              <div style={{background:C.white,width:300,height:'100vh',overflowY:'auto',padding:16}}>
                <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:16}}>
                  <span style={{fontFamily:F.b,fontWeight:700,fontSize:15}}>Filters</span>
                  <button onClick={()=>setMobFilter(false)} style={{background:'none',border:'none',cursor:'pointer',fontSize:20}}>×</button>
                </div>
                <SidebarFilter filters={filters} setFilters={setFilters} products={products}/>
              </div>
            </div>
          )}
          <div style={{flex:1,minWidth:0}}>
            {loadingApi ? (
              <div style={{padding:40, textAlign:'center'}}>Loading products…</div>
            ) : apiError ? (
              <div style={{padding:40, textAlign:'center', color:'#C62828'}}>{apiError}</div>
            ) : paginated.length===0 ? (
              <div style={{display:'flex',flexDirection:'column',alignItems:'center',padding:'64px 24px',textAlign:'center',gap:16,background:C.white,borderRadius:20,border:`1.5px dashed ${C.border}`}}>
                <span style={{fontSize:52}}>🌿</span>
                <h3 style={{fontFamily:F.b,fontWeight:700,fontSize:18,color:C.text}}>No products found</h3>
                <p style={{fontFamily:F.b,fontSize:13,color:C.muted,maxWidth:280}}>Try adjusting your filters or search query.</p>
                <button onClick={()=>{setFilters(INIT_FILTERS);setSearch('');}} style={{padding:'10px 24px',borderRadius:99,background:C.primary,color:'#fff',border:'none',cursor:'pointer',fontFamily:F.b,fontSize:13,fontWeight:600}}>♻️ Clear Filters</button>
              </div>
            ) : (
              <div style={view==='grid'?{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(210px,1fr))',gap:16}:{display:'flex',flexDirection:'column',gap:12}}>
                {view==='grid'?paginated.map((p,i)=><ProductCard key={p.id} product={p} delay={i*40}/>):paginated.map(p=><ListCard key={p.id} product={p}/>)}
              </div>
            )}
            {pages>1&&(
              <div style={{display:'flex',justifyContent:'center',alignItems:'center',gap:6,marginTop:36}}>
                <PageBtn disabled={page===1} onClick={()=>setPage(p=>p-1)}>‹</PageBtn>
                {Array.from({length:pages},(_,i)=>i+1).map(n=>{
                  if(n===1||n===pages||Math.abs(n-page)<=1)return<PageBtn key={n} active={n===page} onClick={()=>setPage(n)}>{n}</PageBtn>;
                  if(Math.abs(n-page)===2)return<span key={n} style={{color:C.muted,padding:'0 2px'}}>…</span>;
                  return null;
                })}
                <PageBtn disabled={page===pages} onClick={()=>setPage(p=>p+1)}>›</PageBtn>
              </div>
            )}
            {paginated.length>0&&(
              <p style={{textAlign:'center',marginTop:14,fontFamily:F.b,fontSize:12,color:C.muted}}>
                Showing {(page-1)*PER_PAGE+1}–{Math.min(page*PER_PAGE,filtered.length)} of {filtered.length} products
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
