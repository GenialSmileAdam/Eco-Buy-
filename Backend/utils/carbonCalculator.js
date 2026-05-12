const materialEmissionFactors = {
  bamboo: 5,
  recycled_plastic: 12,
  organic_cotton: 14,
  glass: 18,
  paper: 8,
  aluminum: 25,
  plastic: 35,
  polyester: 40,
  leather: 55,
  electronics: 70,
  default: 30,
};

const shippingEmissionFactors = {
  local: 5,
  regional: 12,
  international: 25,
  express: 35,
  default: 15,
};

const clampScore = (score) => Math.max(0, Math.min(100, Math.round(score)));

const normalizeKey = (value) =>
  String(value || "default")
    .trim()
    .toLowerCase()
    .replace(/\s+/g, "_");

const getCarbonLabel = (carbonFootprint) => {
  if (carbonFootprint <= 20) return "LOW";
  if (carbonFootprint <= 50) return "MEDIUM";
  return "HIGH";
};

const calculateEcoScore = (product) => {
  const materialKey = normalizeKey(product.material);
  const shippingKey = normalizeKey(product.shippingType);
  const manufacturingEmission =
    Number(product.manufacturingEmission) ||
    materialEmissionFactors[materialKey] ||
    materialEmissionFactors.default;
  const shippingEmission =
    Number(product.shippingEmission) ||
    shippingEmissionFactors[shippingKey] ||
    shippingEmissionFactors.default;

  let score = 100 - manufacturingEmission - shippingEmission;

  if (product.recyclable) score += 10;
  if (product.biodegradable) score += 10;

  const carbonFootprint = Math.max(
    0,
    Math.round((manufacturingEmission + shippingEmission) * 100) / 100
  );

  return {
    manufacturingEmission,
    shippingEmission,
    carbonFootprint,
    sustainabilityScore: clampScore(score),
    carbonLabel: getCarbonLabel(carbonFootprint),
  };
};

module.exports = {
  calculateEcoScore,
  getCarbonLabel,
  materialEmissionFactors,
  shippingEmissionFactors,
};
