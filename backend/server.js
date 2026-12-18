const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const config = require("./config");

const app = express();
app.use(cors());
app.use(express.json());

app.get("/health", (req, res) => {
  res.json({ ok: true, rollNo: config.rollNo || null });
});

app.listen(config.port, "0.0.0.0", () => {
  console.log(`Server running on port ${config.port}`);
});

if (!config.mongoUri) {
  console.error("MONGO_URI is missing");
} else {
  mongoose
    .connect(config.mongoUri)
    .then(() => console.log("MongoDB connected"))
    .catch((err) => console.error("MongoDB connection error:", err.message));
}