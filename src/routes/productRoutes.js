const express = require("express");
const router = express.Router();
const Product = require("../models/Product");
const {
  createProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct
} = require("../controllers/productController");
const auth = require("../middleware/auth");

// Public: anyone logged in can view products
router.get("/", auth(), getProducts);
router.get("/:id", auth(), getProductById);

// Admin only: manage products
router.post("/", auth("admin"), createProduct);
router.put("/:id", auth("admin"), updateProduct);
router.delete("/:id", auth("admin"), deleteProduct);



// 🔍 Search product by name
router.get("/search/:name", async (req, res) => {
  try {
    const product = await Product.findOne({
      name: { $regex: req.params.name, $options: "i" } // case insensitive
    });

    if (!product) return res.status(404).json({ message: "Product not found" });

    res.json({ product });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
