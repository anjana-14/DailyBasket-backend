const express = require("express");
const router = express.Router();
const Order = require("../models/Order");

// ➤ Save Bill / Create Order
const Product = require("../models/Product");   // 🔥 add this import at top if not present

router.post("/", async (req, res) => {
  try {
    const { items, grandTotal } = req.body;

    if (!items || !items.length) {
      return res.status(400).json({ message: "No items in order" });
    }

    // ➤ Create order first
    const order = await Order.create({
      items,
      grandTotal,
    });

    // ➤ Update stock for each product
    for (const item of items) {
  const product = await Product.findById(item.product);
  if (product.stock < item.quantity) {
    return res.status(400).json({ message: `${product.name} has insufficient stock` });
  }
  await Product.findByIdAndUpdate(item.product, {
    $inc: { stock: -item.quantity },
  });
}


    res.status(201).json({ message: "Order saved & stock updated", order });
  } catch (err) {
    console.error("Order save error:", err);
    res.status(500).json({ message: "Server error" });
  }
});


// ➤ Get all orders (for Order History page)
router.get("/", async (req, res) => {
  try {
    const orders = await Order.find()
      .populate("items.product", "name price")
      .sort({ createdAt: -1 });

    res.json({ orders });
  } catch (err) {
    console.error("Order fetch error:", err);
    res.status(500).json({ message: "Server error while fetching orders" });
  }
});

module.exports = router;
