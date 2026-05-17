export const COLORS = {
  bg:      '#F8F7F2',
  white:   '#FFFFFF',
  primary: '#2E7D32',
  dark:    '#1B5E20',
  light:   '#E8F5E9',
  accent:  '#66BB6A',
  muted:   '#A5D6A7',
  text:    '#1B1B1B',
  gray:    '#6B7280',
  border:  '#E8E8E0',
  card:    '#F0F0E8',
  danger:  '#EF5350',
  warn:    '#F57F17',
};

export const FONTS = {
  head: "'Playfair Display', serif",
  body: "'DM Sans', sans-serif",
};

export const ECO_GRADES = {
  'A+': { color: '#1B5E20', bg: '#E8F5E9', label: 'Excellent'  },
  'A':  { color: '#2E7D32', bg: '#C8E6C9', label: 'Very Good'  },
  'B':  { color: '#F57F17', bg: '#FFF9C4', label: 'Good'       },
  'C':  { color: '#BF360C', bg: '#FBE9E7', label: 'Average'    },
};

export const CATEGORY_META = {
  'Kitchen':       { icon: 'Utensils',    color: '#FFF8E1', accent: '#F9A825' },
  'Personal Care': { icon: 'Droplets',    color: '#E3F2FD', accent: '#1565C0' },
  'Home & Living': { icon: 'Home',        color: '#E8F5E9', accent: '#2E7D32' },
  'Accessories':   { icon: 'ShoppingBag', color: '#FCE4EC', accent: '#880E4F' },
  'Stationery':    { icon: 'PencilLine',  color: '#EDE7F6', accent: '#4527A0' },
};

export const NAV_LINKS = [
  { label: 'Shop',         path: '/shop'          },
  { label: 'About',        path: '/#about'        },
  { label: 'How It Works', path: '/#how-it-works' },
];

export const SORT_OPTIONS = [
  { value: 'featured',   label: 'Featured'            },
  { value: 'price-asc',  label: 'Price: Low to High'  },
  { value: 'price-desc', label: 'Price: High to Low'  },
  { value: 'rating',     label: 'Best Rated'          },
  { value: 'eco',        label: 'Eco Score'           },
  { value: 'co2',        label: 'Lowest CO₂'          },
  { value: 'newest',     label: 'New Arrivals'        },
];

export const PROMO_CODES = [
  { code: 'ECO10',   discount: 0.10, label: '10% off for eco warriors' },
  { code: 'GREEN20', discount: 0.20, label: '20% off for members'      },
  { code: 'SAVE15',  discount: 0.15, label: '15% first order discount' },
];

export const CERTIFICATIONS = [
  'GOTS Certified', 'Fair Trade', 'Artisan Verified', 'Carbon Neutral',
];

export const SHIPPING_METHODS = [
  { id: 'eco',      label: 'Eco Delivery (5–7 days)', co2: '0.05 kg', icon: 'Leaf',    price: 800,  recommended: true  },
  { id: 'standard', label: 'Standard (3–5 days)',     co2: '0.12 kg', icon: 'Package', price: 1500, recommended: false },
  { id: 'express',  label: 'Express (1–2 days)',      co2: '0.28 kg', icon: 'Zap',     price: 3000, recommended: false },
];

export const ECO_BADGES = [
  { id: 1, name: 'First Eco Order', icon: 'Sprout',   earned: true  },
  { id: 2, name: 'Carbon Hero',     icon: 'Trophy',   earned: true  },
  { id: 3, name: 'Zero Plastic',    icon: 'Recycle',  earned: true  },
  { id: 4, name: 'Tree Planter',    icon: 'TreePine', earned: false },
  { id: 5, name: 'Eco Veteran',     icon: 'Globe',    earned: false },
  { id: 6, name: 'Green Champion',  icon: 'Medal',    earned: false },
];