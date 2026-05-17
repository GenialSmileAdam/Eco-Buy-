import { Leaf, Zap, TrendingDown, Star } from 'lucide-react';
import { ECO_GRADES } from '../../utils/constants';

// ── Eco Score Badge ───────────────────────────────────────────────────────────
export function EcoScoreBadge({ grade, size = 'sm' }) {
  const g = ECO_GRADES[grade] || ECO_GRADES['A'];
  const pad = size === 'lg' ? '4px 12px' : size === 'md' ? '3px 10px' : '2px 8px';
  const fs  = size === 'lg' ? 12 : size === 'md' ? 11 : 10;
  return (
    <span style={{
      background: g.bg, color: g.color,
      fontFamily: "'DM Sans', sans-serif",
      fontSize: fs, fontWeight: 700, padding: pad,
      borderRadius: 99, display: 'inline-flex', alignItems: 'center', gap: 3,
    }}>
      <Leaf size={fs - 1} /> {grade}
    </span>
  );
}

// ── Carbon CO2 Badge ──────────────────────────────────────────────────────────
export function CarbonBadge({ co2, size = 'sm' }) {
  const color = co2 <= 0.3 ? '#1B5E20' : co2 <= 0.7 ? '#2E7D32' : '#F57F17';
  const bg    = co2 <= 0.3 ? '#E8F5E9'  : co2 <= 0.7 ? '#F1F8E9'  : '#FFF8E1';
  const pad   = size === 'lg' ? '4px 12px' : '2px 8px';
  const fs    = size === 'lg' ? 12 : 10;
  return (
    <span style={{
      background: bg, color,
      fontFamily: "'DM Sans', sans-serif",
      fontSize: fs, fontWeight: 600, padding: pad,
      borderRadius: 99, display: 'inline-flex', alignItems: 'center', gap: 3,
    }}>
      <Zap size={fs - 1} /> {co2} kg CO₂
    </span>
  );
}

// ── Eco Grade Ring (SVG) ──────────────────────────────────────────────────────
export function EcoRing({ grade, size = 72 }) {
  const g = ECO_GRADES[grade] || ECO_GRADES['A'];
  const r = size * 0.37;
  const c = size / 2;
  const fill = grade === 'A+' ? 0.97 : grade === 'A' ? 0.85 : grade === 'B' ? 0.65 : 0.45;
  return (
    <div style={{ position: 'relative', width: size, height: size }}>
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
        <circle cx={c} cy={c} r={r} fill="none" stroke={g.bg} strokeWidth={size * 0.09} />
        <circle cx={c} cy={c} r={r} fill="none" stroke={g.color} strokeWidth={size * 0.09}
          strokeDasharray={`${2 * Math.PI * r}`}
          strokeDashoffset={`${2 * Math.PI * r * (1 - fill)}`}
          strokeLinecap="round"
        />
      </svg>
      <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
        <span style={{ fontFamily: "'Playfair Display', serif", fontWeight: 800, fontSize: size * 0.28, color: g.color, lineHeight: 1 }}>{grade}</span>
        <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: size * 0.1, color: g.color, fontWeight: 600, letterSpacing: 0.5, textTransform: 'uppercase' }}>ECO</span>
      </div>
    </div>
  );
}

// ── CO2 Saving Chip ───────────────────────────────────────────────────────────
export function SavingChip({ text }) {
  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: 5, background: '#F1F8E9', borderRadius: 7, padding: '4px 8px' }}>
      <TrendingDown size={10} color="#2E7D32" />
      <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 10, color: '#2E7D32', fontWeight: 500 }}>{text}</span>
    </div>
  );
}

// ── Stars ─────────────────────────────────────────────────────────────────────
export function StarRow({ rating, reviews, size = 11 }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
      <div style={{ display: 'flex', gap: 1 }}>
        {[1, 2, 3, 4, 5].map(i => (
          <Star
            key={i}
            size={size}
            fill={i <= rating ? '#F5A623' : 'none'}
            color={i <= rating ? '#F5A623' : '#D1D5DB'}
            strokeWidth={1.5}
          />
        ))}
      </div>
      {reviews !== undefined && (
        <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 10, color: '#6B7280' }}>
          {rating} ({reviews})
        </span>
      )}
    </div>
  );
}