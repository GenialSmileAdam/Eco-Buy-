const Product = require("../models/Product");
const { calculateEcoScore } = require("../utils/carbonCalculator");

const getProductCarbon = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.productId).select(
      "name material manufacturingEmission shippingEmission carbonFootprint carbonLabel sustainabilityScore recyclable biodegradable"
    );

    if (!product) {
      res.status(404);
      throw new Error("Product not found");
    }

    res.json({
      success: true,
      carbon: {
        productId: product._id,
        name: product.name,
        material: product.material,
        manufacturingEmission: product.manufacturingEmission,
        shippingEmission: product.shippingEmission,
        carbonFootprint: product.carbonFootprint,
        carbonLabel: product.carbonLabel,
        sustainabilityScore: product.sustainabilityScore,
        recyclable: product.recyclable,
        biodegradable: product.biodegradable,
      },
    });
  } catch (error) {
    next(error);
  }
};

const calculateCarbon = async (req, res, next) => {
  try {
    const carbon = calculateEcoScore(req.body);
    res.json({ success: true, carbon });
  } catch (error) {
    next(error);
  }
};

module.exports = { getProductCarbon, calculateCarbon };
