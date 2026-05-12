const Cart = require("../models/Cart");
const Product = require("../models/Product");

const getUserCart = async (req, res, next) => {
  try {
    const cart = await Cart.findOne({ user: req.user._id }).populate(
      "items.product"
    );

    res.json({
      success: true,
      cart: cart || { user: req.user._id, items: [] },
    });
  } catch (error) {
    next(error);
  }
};

const addToCart = async (req, res, next) => {
  try {
    const { productId, quantity = 1 } = req.body;
    const product = await Product.findById(productId);

    if (!product) {
      res.status(404);
      throw new Error("Product not found");
    }

    if (product.stock < quantity) {
      res.status(400);
      throw new Error("Requested quantity is not available");
    }

    let cart = await Cart.findOne({ user: req.user._id });
    if (!cart) {
      cart = await Cart.create({ user: req.user._id, items: [] });
    }

    const existingItem = cart.items.find(
      (item) => item.product.toString() === productId
    );

    if (existingItem) {
      const nextQuantity = existingItem.quantity + Number(quantity);
      if (product.stock < nextQuantity) {
        res.status(400);
        throw new Error("Requested quantity is not available");
      }

      existingItem.quantity = nextQuantity;
    } else {
      cart.items.push({ product: productId, quantity });
    }

    await cart.save();
    await cart.populate("items.product");

    res.status(201).json({ success: true, cart });
  } catch (error) {
    next(error);
  }
};

const removeFromCart = async (req, res, next) => {
  try {
    const cart = await Cart.findOne({ user: req.user._id });

    if (!cart) {
      res.status(404);
      throw new Error("Cart not found");
    }

    cart.items = cart.items.filter(
      (item) => item.product.toString() !== req.params.productId
    );
    await cart.save();
    await cart.populate("items.product");

    res.json({ success: true, cart });
  } catch (error) {
    next(error);
  }
};

module.exports = { getUserCart, addToCart, removeFromCart };
