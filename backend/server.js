const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const config = require("./config");
const auth = require("./middleware/auth");
const authRoutes = require("./routes/auth");
const vmsRoutes = require("./routes/vms");
const adminRoutes = require("./routes/admin");

const app = express();
const allowedOrigins = [
  "https://nimbuslab-frontend.vercel.app",
  "http://localhost:5173",
];
app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      return callback(new Error("Not allowed by CORS"));
    },
  })
);
app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/vms", auth, vmsRoutes);
app.use("/api/admin", auth, adminRoutes);
app.get("/health", (req, res) => {
  res.json({
    roll_no: process.env.ROLL_NO || config.rollNo || "2500320101173",
    problem: 1,
    commit: process.env.RENDER_GIT_COMMIT || "latest",
  });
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