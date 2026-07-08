const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
require("dotenv").config();

const User = require("./src/models/User");

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    // Delete existing admin if it exists
    await User.deleteOne({ email: "admin@gmail.com" });

    // Hash password
    const passwordHash = await bcrypt.hash("admin123", 10);

    // Create admin
    await User.create({
      name: "Admin",
      email: "admin@gmail.com",
      passwordHash,
      role: "admin",
    });

    console.log("✅ Admin created successfully!");
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

seed();