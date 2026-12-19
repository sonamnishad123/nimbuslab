const express = require("express");
const router = express.Router();

router.use((req, res, next) => {
  const role = req.user?.role || req.role;
  if (role !== "admin") {
    return res.status(403).json({ error: "Forbidden: admin access required" });
  }
  next();
});

router.get("/stats", (req, res) => {
  res.json({ status: "ok" });
});

module.exports = router;