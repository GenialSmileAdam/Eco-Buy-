const express = require("express");
const {
  getProductCarbon,
  calculateCarbon,
} = require("../controllers/carbonController");

const router = express.Router();

router.get("/:productId", getProductCarbon);
router.post("/calculate", calculateCarbon);

module.exports = router;
