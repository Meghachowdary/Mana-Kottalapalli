const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const Donation = require("./models/Donation.cjs");

const app = express();

app.use(cors());
app.use(express.json());

// Home route
app.get("/", (req, res) => {
  res.json({
    message: "Mana Kottalapalli Donation Server is running 🙏",
  });
});

// Create donation
app.post("/api/donations", async (req, res) => {
  try {
    const { name, phone, amount, message } = req.body;

    const donation = new Donation({
      name,
      phone,
      amount,
      message,
    });

    await donation.save();

    res.status(201).json({
      message: "Donation saved successfully ❤️",
      donation,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Failed to save donation",
    });
  }
});

// MongoDB connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connected successfully ✅");

    app.listen(5000, () => {
      console.log("Server running on http://localhost:5000");
    });
  })
  .catch((error) => {
    console.error("MongoDB connection failed ❌");
    console.error(error);
  });