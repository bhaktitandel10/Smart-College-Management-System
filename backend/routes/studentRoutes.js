// const router = require("express").Router();
// const {
//   addStudent,
//   getStudents,
//   deleteStudent,
//   updateStudent
// } = require("../controllers/studentController");

// const authMiddleware = require("../middleware/authMiddleware");

// const authorizeRoles = require("../middleware/roleMiddleware");

// router.get("/", authMiddleware, authorizeRoles("admin", "teacher"), getStudents);

// router.post("/", authMiddleware, authorizeRoles("admin"), addStudent);

// router.put("/:id", authMiddleware, authorizeRoles("admin"), updateStudent);

// router.delete("/:id", authMiddleware, authorizeRoles("admin"), deleteStudent);

// module.exports = router;

const express = require("express");
const router = express.Router();
const studentController = require("../controllers/studentController");
const auth = require("../middleware/authMiddleware");

// Routes
router.post("/", auth, studentController.addStudent);
router.get("/", auth, studentController.getStudents);
router.delete("/:id", auth, studentController.deleteStudent);

// अगर आपने update function नहीं बनाया है, तो नीचे वाली लाइन को कमेंट कर दें या डिलीट कर दें
// router.put("/:id", auth, studentController.updateStudent);

module.exports = router;
