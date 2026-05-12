const mongoose = require("mongoose");
const { calculateEcoScore } = require("../utils/carbonCalculator");

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Product name is required"],
      trim: true,
    },
    description: {
      type: String,
      required: [true, "Product description is required"],
      trim: true,
    },
    price: {
      type: Number,
      required: [true, "Product price is required"],
      min: 0,
    },
    category: {
      type: String,
      required: [true, "Product category is required"],
      trim: true,
    },
    image: {
      type: String,
      default: "",
    },
    material: {
      type: String,
      required: [true, "Product material is required"],
      trim: true,
    },
    shippingType: {
      type: String,
      enum: ["local", "regional", "international", "express"],
      default: "regional",
    },
    manufacturingEmission: {
      type: Number,
      min: 0,
    },
    shippingEmission: {
      type: Number,
      min: 0,
    },
    carbonFootprint: {
      type: Number,
      default: 0,
      min: 0,
    },
    carbonLabel: {
      type: String,
      enum: ["LOW", "MEDIUM", "HIGH"],
      default: "LOW",
    },
    sustainabilityScore: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },
    recyclable: {
      type: Boolean,
      default: false,
    },
    biodegradable: {
      type: Boolean,
      default: false,
    },
    labels: {
      type: [String],
      default: [],
    },
    stock: {
      type: Number,
      required: [true, "Product stock is required"],
      default: 0,
      min: 0,
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
  },
  { timestamps: true }
);

productSchema.pre("save", function attachCarbonScore(next) {
  const carbon = calculateEcoScore(this);
  this.manufacturingEmission = carbon.manufacturingEmission;
  this.shippingEmission = carbon.shippingEmission;
  this.carbonFootprint = carbon.carbonFootprint;
  this.sustainabilityScore = carbon.sustainabilityScore;
  this.carbonLabel = carbon.carbonLabel;
  next();
});

module.exports = mongoose.model("Product", productSchema);
