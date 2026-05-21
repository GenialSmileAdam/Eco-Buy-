const BADGES = {
  LOW: { badge: "Low Carbon", badgeColor: "#2E7D32", ecoScore: "A+" },
  MEDIUM: { badge: "Eco Pick", badgeColor: "#1565C0", ecoScore: "A" },
  HIGH: { badge: "Verified", badgeColor: "#E65100", ecoScore: "B" },
};

const CATEGORY_COLORS = {
  'Kitchen':       ['%23FFF9E6', '%23E65100'],
  'Personal Care': ['%23E3F2FD', '%231565C0'],
  'Home & Living': ['%23E8F5E9', '%231B5E20'],
  'Accessories':   ['%23FCE4EC', '%23880E4F'],
  'Stationery':    ['%23EDE7F6', '%234527A0'],
  'Apparel':       ['%23E8EAF6', '%23283593'],
};

export const getEcoPlaceholder = (name = '', category = '') => {
  const [bg, fg] = CATEGORY_COLORS[category] || ['%23E8F5E9', '%232E7D32'];
  const letter = (name || category || 'E')[0].toUpperCase();
  const cat = (category || 'Eco').replace(/&/g, '%26');
  const svg = [
    `<svg xmlns='http://www.w3.org/2000/svg' width='400' height='400' viewBox='0 0 400 400'>`,
    `<rect width='400' height='400' fill='${bg}'/>`,
    `<circle cx='200' cy='185' r='90' fill='${fg}' opacity='0.12'/>`,
    `<circle cx='200' cy='185' r='60' fill='${fg}' opacity='0.12'/>`,
    `<text x='200' y='215' text-anchor='middle' font-family='Arial,sans-serif' font-weight='900' font-size='110' fill='${fg}' opacity='0.45'>${letter}</text>`,
    `<text x='200' y='310' text-anchor='middle' font-family='Arial,sans-serif' font-size='22' font-weight='600' fill='${fg}' opacity='0.6'>${cat}</text>`,
    `</svg>`,
  ].join('');
  return `data:image/svg+xml;charset=utf-8,${svg}`;
};

const titleCase = (value = "") =>
  String(value)
    .replace(/_/g, " ")
    .replace(/\w\S*/g, (word) => word[0].toUpperCase() + word.slice(1).toLowerCase());

const ecoScoreFromNumber = (score = 0) => {
  if (score >= 85) return "A+";
  if (score >= 70) return "A";
  if (score >= 50) return "B";
  return "C";
};

const stableRating = (id = "") => {
  const total = String(id)
    .split("")
    .reduce((sum, char) => sum + char.charCodeAt(0), 0);
  return Number((4.4 + (total % 6) / 10).toFixed(1));
};

export const normalizeProduct = (product = {}) => {
  const id = product.id || product._id;
  const carbonLabel = product.carbonLabel || "LOW";
  const fallbackBadge = BADGES[carbonLabel] || BADGES.LOW;
  const price = Number(product.price || 0);
  const originalPrice = product.originalPrice || Math.round(price * 1.25);
  const material = titleCase(product.material || "Eco Material");
  const carbonFootprint = Number(product.carbonFootprint || product.co2 || 0);
  const sustainabilityScore = Number(product.sustainabilityScore || 0);

  return {
    ...product,
    id,
    price,
    originalPrice,
    material,
    co2: carbonFootprint,
    ecoScore: product.ecoScore || ecoScoreFromNumber(sustainabilityScore),
    badge: product.badge || fallbackBadge.badge,
    badgeColor: product.badgeColor || fallbackBadge.badgeColor,
    rating: product.rating || stableRating(id),
    reviews: product.reviews || 40 + (String(id).charCodeAt(0) || 0),
    tag: product.tag || [material, carbonLabel.toLowerCase(), product.category].filter(Boolean).join(" · "),
    saving:
      product.saving ||
      `${carbonFootprint.toFixed(1)} kg CO2 footprint · ${sustainabilityScore}/100 sustainability`,
    variant: product.variant || product.labels?.slice(0, 2).join(" · ") || "Standard",
    bestseller: Boolean(product.bestseller || carbonLabel === "LOW"),
  };
};

export const productsFromResponse = (response) => {
  const raw = response?.products || response?.data || response || [];
  const mapped = raw.map(normalizeProduct);
  // Mark the 6 most recently created as new arrivals so the filter is always usable
  const sorted = [...mapped].sort((a, b) => {
    const aT = a.createdAt ? new Date(a.createdAt).getTime() : 0;
    const bT = b.createdAt ? new Date(b.createdAt).getTime() : 0;
    return bT - aT;
  });
  const newIds = new Set(sorted.slice(0, 6).map(p => p.id));
  return mapped.map(p => ({ ...p, newArrival: Boolean(p.newArrival) || newIds.has(p.id) }));
};

export const productFromResponse = (response) =>
  normalizeProduct(response?.product || response?.data || response);
