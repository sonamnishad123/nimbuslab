const express = require("express");
const jwt = require("jsonwebtoken");

const router = express.Router();

router.post("/login", (req, res) => {
  const { email, password } = req.body || {};
  if (!email || !password) {
    return res.status(400).json({ error: "Email and password are required" });
  }

  const secret = process.env.JWT_SECRET || "dev-secret";
  const token = jwt.sign({ email, role: "user" }, secret, { expiresIn: "7d" });
  return res.json({ token, user: { email, role: "user" } });
});

router.post("/register", (req, res) => {
  const { email, password } = req.body || {};
  if (!email || !password) {
    return res.status(400).json({ error: "Email and password are required" });
  }
  return res.status(201).json({ message: "Registered", email });
});

module.exports = router;