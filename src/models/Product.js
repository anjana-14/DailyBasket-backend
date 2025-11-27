const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    price: { type: Number, required: true },
    stock: { type: Number, required: true },
    category: { type: String, default: "General" },
    barcode: { type: String, unique: true, sparse: true }, // NEW

  },
  { timestamps: true }
);

module.exports = mongoose.model("Product", productSchema);
