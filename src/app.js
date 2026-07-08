const express = require('express');
const cors = require('cors');
const stockLogRoutes = require("./routes/stockLogRoutes");



//const authRoutes = require('./routes/authRoutes');
//const productRoutes = require('./routes/productRoutes');
//const orderRoutes = require('./routes/orderRoutes');

const app = express();

app.use(cors({
  origin: process.env.CORS_ORIGIN,   // Netlify URL will come from .env
  credentials: true
}));
app.use(express.json());

app.get('/', (req, res) => {
  res.send('Supermarket Billing API is running');
});

app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/products", require("./routes/productRoutes"));
app.use("/api/orders", require("./routes/orderRoutes"));
app.use("/api/stocklogs", stockLogRoutes);

module.exports = app;
