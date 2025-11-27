const express = require("express");
const router = express.Router();
const StockLog = require("../models/StockLog");

router.get("/", async (req, res) => {
  const logs = await StockLog.find().populate("product", "name").sort({ createdAt: -1 });
  res.json({ logs });
});

module.exports = router;
