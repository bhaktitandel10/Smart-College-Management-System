const router = require("express").Router();
const {
  addStudent,
  getStudents,
  deleteStudent,
  updateStudent
} = require("../controllers/studentController");

const authMiddleware = require("../middleware/authMiddleware");

const authorizeRoles = require("../middleware/roleMiddleware");

router.get("/", authMiddleware, authorizeRoles("admin", "teacher"), getStudents);

router.post("/", authMiddleware, authorizeRoles("admin"), addStudent);

router.put("/:id", authMiddleware, authorizeRoles("admin"), updateStudent);

router.delete("/:id", authMiddleware, authorizeRoles("admin"), deleteStudent);

module.exports = router;