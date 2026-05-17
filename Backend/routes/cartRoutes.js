const express = require("express");
const {
  getUserCart,
  addToCart,
  removeFromCart,
} = require("../controllers/cartController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", protect, getUserCart);
router.post("/add", protect, addToCart);
router.delete("/:productId", protect, removeFromCart);

module.exports = router;
