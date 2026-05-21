const Cart = require("../models/Cart");
const Order = require("../models/Order");
const Product = require("../models/Product");

const buildOrderItems = async (items) => {
  const orderItems = [];

  for (const item of items) {
    const productId = item.product || item.productId;
    const quantity = Number(item.quantity || 1);
    const product = await Product.findById(productId);

    if (!product) throw new Error(`Product not found: ${productId}`);
    if (product.stock < quantity) {
      throw new Error(`Insufficient stock for ${product.name}`);
    }

    orderItems.push({
      product: product._id,
      quantity,
      price: product.price,
      carbonFootprint: product.carbonFootprint,
    });
  }

  return orderItems;
};

const createOrder = async (req, res, next) => {
  try {
    const requestItems = req.body.products;
    let items = requestItems;

    if (!items || items.length === 0) {
      const cart = await Cart.findOne({ user: req.user._id });
      items = cart?.items || [];
    }

    if (!items.length) {
      res.status(400);
      throw new Error("No products provided for order");
    }

    const products = await buildOrderItems(items);
    const totalPrice = products.reduce(
      (total, item) => total + item.price * item.quantity,
      0
    );
    const totalCarbonFootprint = products.reduce(
      (total, item) => total + item.carbonFootprint * item.quantity,
      0
    );

    const order = await Order.create({
      user: req.user._id,
      products,
      totalPrice,
      totalCarbonFootprint,
      status: "pending",
    });

    for (const item of products) {
      await Product.findByIdAndUpdate(item.product, {
        $inc: { stock: -item.quantity },
      });
    }

    await Cart.findOneAndUpdate({ user: req.user._id }, { items: [] });

    res.status(201).json({ success: true, order });
  } catch (error) {
    next(error);
  }
};

const getOrderById = async (req, res, next) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate("user", "name email")
      .populate("products.product", "name image sustainabilityScore carbonLabel");

    if (!order) {
      res.status(404);
      throw new Error("Order not found");
    }

    const ownsOrder = order.user._id.toString() === req.user._id.toString();
    if (!ownsOrder && req.user.role !== "admin") {
      res.status(403);
      throw new Error("You cannot view this order");
    }

    res.json({ success: true, order });
  } catch (error) {
    next(error);
  }
};

const getMyOrders = async (req, res, next) => {
  try {
    const orders = await Order.find({ user: req.user._id })
      .populate("products.product", "name image sustainabilityScore carbonLabel carbonFootprint")
      .sort({
        createdAt: -1,
      });
    res.json({ success: true, count: orders.length, orders });
  } catch (error) {
    next(error);
  }
};

module.exports = { createOrder, getOrderById, getMyOrders };
