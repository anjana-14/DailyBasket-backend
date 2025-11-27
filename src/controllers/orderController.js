const Order = require("../models/Order");
const Product = require("../models/Product");
const StockLog = require("../models/StockLog");

const createOrder = async (req, res) => {
  try {
    const { items, subtotal, discount, gst, grandTotal, customer } = req.body;
    if (!items || items.length === 0)
      return res.status(400).json({ message: "No items provided" });

    const orderItems = [];

    for (const item of items) {
      const product = await Product.findById(item.product);
      if (!product) return res.status(404).json({ message: "Product not found" });

      if (product.stock < item.quantity)
        return res.status(400).json({
          message: `Not enough stock for ${product.name}`
        });

      // Add item to order list
      orderItems.push({
        product: product._id,
        quantity: item.quantity,
        price: item.price
      });

      // Reduce stock
      const newStock = product.stock - item.quantity;
      await Product.findByIdAndUpdate(product._id, { stock: newStock });

      // Record Stock Log
      await StockLog.create({
        product: product._id,
        qtyChange: -item.quantity,
        type: "Sale"
      });
    }

    // Create Order
    const order = await Order.create({
      items: orderItems,
      customer,
      subtotal,
      discount,
      gst,
      grandTotal,
      createdBy: req.user.id
    });

    res.status(201).json({ message: "Order created", order });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

const getOrders = async (req, res) => {
  try {
    const filter = req.user.role === "admin" ? {} : { createdBy: req.user.id };

    const orders = await Order.find(filter)
      .populate("items.product", "name price")
      .populate("createdBy", "name email")
      .sort({ createdAt: -1 });

    res.json({ orders });
  } catch {
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = { createOrder, getOrders };
