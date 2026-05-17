import { useState } from 'react';
import { ChevronUp, ChevronDown, Filter, Check, X } from 'lucide-react';
import { ECO_GRADES } from '../../utils/constants';
import { PRODUCTS } from '../../data/products';

const CATEGORIES = ['Kitchen', 'Personal Care', 'Home & Living', 'Accessories', 'Stationery'];
const ECO_SCORES = ['A+', 'A', 'B', 'C'];
const MATERIALS  = ['Bamboo', 'Cotton', 'Recycled', 'Natural', 'Wood', 'Linen', 'Cork', 'Hemp'];

const S = { primary:'#2E7D32', light:'#E8F5E9', text:'#1B1B1B', muted:'#6B7280', border:'#E8E8E0', bg:'#F8F7F2', card:'#F0F0E8' };
const F = { h:"'Playfair Display',serif", b:"'DM Sans',sans-serif" };

function Section({ label, id, open, onToggle, children }) {
  return (
    <div style={{ borderBottom: `1px solid ${S.border}`, paddingBottom: 16, marginBottom: 16 }}>
      <button onClick={() => onToggle(id)} style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: 'none', border: 'none', cursor: 'pointer', padding: '0 0 10px' }}>
        <span style={{ fontFamily: F.b, fontWeight: 700, fontSize: 13, color: S.text }}>{label}</span>
        {open ? <ChevronUp size={14} color={S.muted} /> : <ChevronDown size={14} color={S.muted} />}
      </button>
      {open && children}
    </div>
  );
}

function Checkbox({ checked, color, onChange }) {
  return (
    <div onClick={onChange} style={{ width: 16, height: 16, borderRadius: 4, border: `2px solid ${checked ? (color||S.primary) : '#CCC'}`, background: checked ? (color||S.primary) : 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', transition: 'all 0.15s', flexShrink: 0 }}>
      {checked && <Check size={10} color="#fff" strokeWidth={3} />}
    </div>
  );
}

export default function SidebarFilter({ filters, setFilters }) {
  const [open, setOpen] = useState({ category:true, ecoScore:true, carbon:true, price:true, material:false, special:true });
  const toggle = (id) => setOpen(p => ({ ...p, [id]: !p[id] }));
  const toggleArr = (field, val) => setFilters(p => ({ ...p, [field]: p[field].includes(val) ? p[field].filter(x=>x!==val) : [...p[field], val] }));
  const clearAll = () => setFilters({ categories:[], ecoScores:[], materials:[], priceRange:[0,55000], maxCO2:1.5, newOnly:false, bestsellerOnly:false });

  const activeCount = [
    filters.categories.length, filters.ecoScores.length, filters.materials.length,
    filters.newOnly?1:0, filters.bestsellerOnly?1:0,
    filters.priceRange[1]<3000?1:0, filters.maxCO2<1.5?1:0,
  ].reduce((a,b)=>a+b,0);

  return (
    <aside className="sidebar-scroll" style={{ width: 256, flexShrink: 0, background: '#fff', borderRadius: 20, border: `1.5px solid ${S.card}`, boxShadow: '0 2px 16px rgba(0,0,0,0.05)', padding: '20px 20px 8px' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 18 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
          <Filter size={15} color={S.primary} />
          <span style={{ fontFamily: F.b, fontWeight: 700, fontSize: 14, color: S.text }}>Filters</span>
          {activeCount > 0 && (
            <span style={{ background: S.primary, color: '#fff', fontFamily: F.b, fontSize: 9, fontWeight: 700, padding: '1px 6px', borderRadius: 99 }}>{activeCount}</span>
          )}
        </div>
        {activeCount > 0 && (
          <button onClick={clearAll} style={{ fontFamily: F.b, fontSize: 11, color: S.primary, fontWeight: 600, background: 'none', border: 'none', cursor: 'pointer' }}>Clear all</button>
        )}
      </div>

      {/* Categories */}
      <Section label="Categories" id="category" open={open.category} onToggle={toggle}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
          {CATEGORIES.map(cat => {
            const count = PRODUCTS.filter(p => p.category === cat).length;
            const checked = filters.categories.includes(cat);
            return (
              <label key={cat} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', cursor: 'pointer' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <Checkbox checked={checked} onChange={() => toggleArr('categories', cat)} />
                  <span style={{ fontFamily: F.b, fontSize: 12, color: '#555' }}>{cat}</span>
                </div>
                <span style={{ fontFamily: F.b, fontSize: 10, color: S.muted, background: S.bg, padding: '1px 6px', borderRadius: 99 }}>{count}</span>
              </label>
            );
          })}
        </div>
      </Section>

      {/* Eco Score */}
      <Section label="Eco Score" id="ecoScore" open={open.ecoScore} onToggle={toggle}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
          {ECO_SCORES.map(score => {
            const m = ECO_GRADES[score];
            const checked = filters.ecoScores.includes(score);
            return (
              <label key={score} onClick={() => toggleArr('ecoScores', score)} style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer' }}>
                <Checkbox checked={checked} color={m.color} onChange={() => {}} />
                <span style={{ background: m.bg, color: m.color, fontFamily: F.b, fontSize: 11, fontWeight: 700, padding: '2px 10px', borderRadius: 99, display: 'inline-flex', alignItems: 'center', gap: 3 }}>
                  🌿 {score}
                </span>
              </label>
            );
          })}
        </div>
      </Section>

      {/* Carbon */}
      <Section label="Carbon Emission" id="carbon" open={open.carbon} onToggle={toggle}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {[{ label:'Low (0–0.3 kg)', max:0.3 }, { label:'Medium (0.3–0.7 kg)', max:0.7 }, { label:'High (0.7+ kg)', max:1.5 }].map(opt => (
            <label key={opt.label} onClick={() => setFilters(p => ({ ...p, maxCO2: filters.maxCO2===opt.max ? 1.5 : opt.max }))} style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer' }}>
              <div style={{ width: 14, height: 14, borderRadius: '50%', border: `2px solid ${filters.maxCO2===opt.max ? S.primary : '#CCC'}`, background: filters.maxCO2===opt.max ? S.primary : 'transparent', flexShrink: 0 }} />
              <span style={{ fontFamily: F.b, fontSize: 11, color: '#555' }}>{opt.label}</span>
            </label>
          ))}
        </div>
      </Section>

      {/* Price */}
      <Section label="Price Range" id="price" open={open.price} onToggle={toggle}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ fontFamily: F.b, fontSize: 11, color: '#555' }}>₦0</span>
            <span style={{ fontFamily: F.b, fontSize: 11, color: '#555', fontWeight: 600 }}>₦{filters.priceRange[1]}</span>
          </div>
          <input type="range" min={0} max={55000} step={50} value={filters.priceRange[1]}
            onChange={e => setFilters(p => ({ ...p, priceRange:[0, +e.target.value] }))}
            style={{ width: '100%', accentColor: S.primary, cursor: 'pointer' }}
          />
          <div style={{ display: 'flex', gap: 5 }}>
          {[5000,10000,25000,55000].map(v => (
              <button key={v} onClick={() => setFilters(p => ({ ...p, priceRange:[0,v] }))} style={{ flex:1, padding:'3px 0', borderRadius:6, border:`1px solid ${S.border}`, background: filters.priceRange[1]===v ? S.primary : S.bg, color: filters.priceRange[1]===v ? '#fff' : S.muted, fontFamily:F.b, fontSize:9, fontWeight:600, cursor:'pointer' }}>
                ₦{v>=1000?`${v/1000}k`:v}
              </button>
            ))}
          </div>
        </div>
      </Section>

      {/* Materials */}
      <Section label="Material" id="material" open={open.material} onToggle={toggle}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          {MATERIALS.map(mat => {
            const checked = filters.materials.includes(mat);
            return (
              <button key={mat} onClick={() => toggleArr('materials', mat)} style={{ padding:'4px 10px', borderRadius:99, border:`1px solid ${checked?S.primary:S.border}`, background:checked?S.light:S.bg, color:checked?S.primary:S.muted, fontFamily:F.b, fontSize:10, fontWeight:500, cursor:'pointer', transition:'all 0.15s' }}>
                {mat}
              </button>
            );
          })}
        </div>
      </Section>

      {/* Special */}
      <Section label="Special" id="special" open={open.special} onToggle={toggle}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {[{ key:'newOnly', label:'New Arrivals' }, { key:'bestsellerOnly', label:'Bestsellers Only' }].map(opt => (
            <label key={opt.key} onClick={() => setFilters(p => ({ ...p, [opt.key]:!p[opt.key] }))} style={{ display:'flex', alignItems:'center', gap:8, cursor:'pointer' }}>
              <Checkbox checked={filters[opt.key]} onChange={() => {}} />
              <span style={{ fontFamily:F.b, fontSize:12, color:'#555' }}>{opt.label}</span>
            </label>
          ))}
        </div>
      </Section>
    </aside>
  );
}
