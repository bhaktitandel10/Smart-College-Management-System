// const router = require("express").Router();
// const {
//   addTeacher,
//   getTeachers,
//   deleteTeacher,
// } = require("../controllers/teacherController");

// const authMiddleware = require("../middleware/authMiddleware");
// const roleMiddleware = require("../middleware/roleMiddleware");

// //  Only Admin
// router.post("/", authMiddleware, roleMiddleware("admin"), addTeacher);
// router.get("/", authMiddleware, roleMiddleware("admin"), getTeachers);
// router.delete("/:id", authMiddleware, roleMiddleware("admin"), deleteTeacher);

// module.exports = router;

const express = require("express");
const router = express.Router();
const {
  addTeacher,
  getTeachers,
  deleteTeacher,
} = require("../controllers/teacherController");
const auth = require("../middleware/authMiddleware");

// Routes
router.post("/", auth, addTeacher); // ये लाइन चेक करें
router.get("/", auth, getTeachers); // ये लाइन चेक करें
router.delete("/:id", auth, deleteTeacher);

module.exports = router;
