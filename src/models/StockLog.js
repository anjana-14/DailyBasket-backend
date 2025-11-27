const mongoose = require("mongoose");

const stockLogSchema = new mongoose.Schema(
  {
    product: { type: mongoose.Schema.Types.ObjectId, ref: "Product", required: true },
    qtyChange: { type: Number, required: true }, // -5 or +20
    type: { type: String, required: true }, // "Sale" or "Stock Update"
  },
  { timestamps: true }
);

module.exports = mongoose.model("StockLog", stockLogSchema);
