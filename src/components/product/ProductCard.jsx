import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, Heart, Check } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { EcoScoreBadge, CarbonBadge, SavingChip, StarRow } from '../common/EcoBadges';
import { getEcoPlaceholder } from '../../utils/productMapper';

// ProductCard — shown in grid and list views across the site.
// It uses real product photos (from Unsplash) instead of emojis.
export default function ProductCard({ product, delay = 0 }) {
  const { isInCart, addToCart, isWishlisted, toggleWishlist } = useCart();
  const { user } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [pop,      setPop]      = useState(false);
  const [imgError, setImgError] = useState(false);

  const inCart = isInCart(product.id);
  const wished = isWishlisted(product.id);

  const handleCart = (e) => {
    e.preventDefault();
    if (!user) { navigate('/login', { state: { from: window.location.pathname } }); return; }
    if (!inCart) {
      setPop(true);
      setTimeout(() => setPop(false), 600);
      showToast(`${product.name} added to cart! 🛒`);
    }
    addToCart(product);
  };

  const handleWish = (e) => {
    e.preventDefault();
    if (!user) { navigate('/login', { state: { from: window.location.pathname } }); return; }
    toggleWishlist(product);
    showToast(wished ? 'Removed from favourites' : 'Added to favourites! ❤️', wished ? 'info' : 'success');
  };

  return (
    <Link to={`/product/${product.id}`} style={{ textDecoration: 'none' }}>
      <div
        className="card-hover anim-fade-up"
        style={{
          background: '#fff',
          borderRadius: 20,
          border: '1.5px solid #F0F0E8',
          boxShadow: '0 2px 16px rgba(46,125,50,0.07)',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          animationDelay: `${delay}ms`,
          animationFillMode: 'both',
          cursor: 'pointer',
        }}
      >
        {/* ── Product Image ── */}
        <div style={{ position: 'relative', height: 200, overflow: 'hidden', background: '#F1F8E9' }}>

          {/* Badge (e.g. "Best Seller", "New") */}
          <span style={{
            position: 'absolute', top: 10, left: 10, zIndex: 2,
            background: product.badgeColor, color: '#fff',
            fontFamily: "'DM Sans', sans-serif", fontSize: 9, fontWeight: 700,
            padding: '3px 9px', borderRadius: 99,
          }}>
            {product.badge}
          </span>

          {/* Wishlist heart button */}
          <button
            onClick={handleWish}
            style={{
              position: 'absolute', top: 8, right: 8, zIndex: 2,
              width: 30, height: 30, borderRadius: '50%',
              background: 'rgba(255,255,255,0.9)', border: 'none',
              cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 1px 4px rgba(0,0,0,0.1)',
            }}
          >
            <Heart size={13} fill={wished ? '#E53935' : 'none'} stroke={wished ? '#E53935' : '#999'} />
          </button>

          {/* Actual product photo — falls back to a category SVG placeholder if image errors */}
          <img
            src={imgError ? getEcoPlaceholder(product.name, product.category) : product.image}
            alt={product.name}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            style={{
              width: '100%', height: '100%',
              objectFit: imgError ? 'contain' : 'cover',
              transition: 'transform 0.3s ease',
            }}
          />
        </div>

        {/* ── Product Info ── */}
        <div style={{ padding: '13px 15px 15px', display: 'flex', flexDirection: 'column', gap: 7, flex: 1 }}>

          {/* Eco badges row */}
          <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
            <EcoScoreBadge grade={product.ecoScore} />
            <CarbonBadge   co2={product.co2} />
          </div>

          {/* Name */}
          <h3 style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 700, fontSize: 13, color: '#1B1B1B', lineHeight: 1.35, margin: 0 }}>
            {product.name}
          </h3>

          {/* Tag line */}
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: '#6B7280', margin: 0 }}>
            {product.tag}
          </p>

          {/* CO₂ saving chip */}
          <SavingChip text={product.saving} />

          {/* Star rating */}
          <StarRow rating={product.rating} reviews={product.reviews} />

          {/* Price + Add to Cart button */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 'auto', paddingTop: 6 }}>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 5 }}>
              <span style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: 17, color: '#1B1B1B' }}>
                ₦{product.price.toLocaleString()}
              </span>
              <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 10, color: '#bbb', textDecoration: 'line-through' }}>
                ₦{product.originalPrice.toLocaleString()}
              </span>
            </div>

            <button
              onClick={handleCart}
              style={{
                display: 'flex', alignItems: 'center', gap: 5,
                background: inCart ? '#2E7D32' : '#E8F5E9',
                color: inCart ? '#fff' : '#2E7D32',
                border: 'none', borderRadius: 99, cursor: 'pointer',
                padding: '6px 12px',
                fontFamily: "'DM Sans', sans-serif", fontSize: 11, fontWeight: 700,
                transform: pop ? 'scale(1.12)' : 'scale(1)',
                transition: 'all 0.18s',
              }}
            >
              {inCart ? <Check size={11} /> : <ShoppingCart size={11} />}
              {inCart ? 'Added' : 'Add'}
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
}
