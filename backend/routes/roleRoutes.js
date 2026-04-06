const router = require("express").Router();
const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

// Only Admin can access
router.get("/admin", authMiddleware, roleMiddleware("admin"), (req, res) => {
  res.json({ message: "Welcome Admin" });
});

// Admin + Teacher
router.get("/teacher", authMiddleware, roleMiddleware("admin", "teacher"), (req, res) => {
  res.json({ message: "Welcome Teacher/Admin" });
});

// All roles
router.get("/student", authMiddleware, roleMiddleware("admin", "teacher", "student"), (req, res) => {
  res.json({ message: "Welcome Student" });
});

module.exports = router;