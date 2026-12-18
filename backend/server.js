const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const config = require("./config");
const auth = require("./middleware/auth");
const authRoutes = require("./routes/auth");
const vmsRoutes = require("./routes/vms");
const adminRoutes = require("./routes/admin");

const app = express();
app.use(cors());
app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/vms", auth, vmsRoutes);
app.use("/api/admin", auth, adminRoutes);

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