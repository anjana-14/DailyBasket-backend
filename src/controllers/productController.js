const Product = require("../models/Product");

// Add new product (admin only)
const createProduct = async (req, res) => {
  try {
    const { name, price, stock, category } = req.body;
    const product = await Product.create({ name, price, stock, category });
    res.status(201).json({ message: "Product created", product });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// Get all products
const getProducts = async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    res.json({ products });
  } catch {
    res.status(500).json({ message: "Server error" });
  }
};

// Get one product
const getProductById = async (req, res) => {
  try {
    const prod = await Product.findById(req.params.id);
    if (!prod) return res.status(404).json({ message: "Not found" });
    res.json({ product: prod });
  } catch {
    res.status(500).json({ message: "Server error" });
  }
};

// Edit product
const updateProduct = async (req, res) => {
  try {
    const prod = await Product.findByIdAndUpdate(req.params.id, req.body, {
      new: true
    });
    res.json({ message: "Product updated", product: prod });
  } catch {
    res.status(500).json({ message: "Server error" });
  }
};

// Delete product
const deleteProduct = async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    res.json({ message: "Product deleted" });
  } catch {
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = {
  createProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct
};
