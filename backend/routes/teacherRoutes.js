const router = require("express").Router();
const {
  addTeacher,
  getTeachers,
  deleteTeacher
} = require("../controllers/teacherController");

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

// 🔐 Only Admin
router.post("/", authMiddleware, roleMiddleware("admin"), addTeacher);
router.get("/", authMiddleware, roleMiddleware("admin"), getTeachers);
router.delete("/:id", authMiddleware, roleMiddleware("admin"), deleteTeacher);

module.exports = router;