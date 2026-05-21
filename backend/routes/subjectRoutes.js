const router = require("express").Router();
const {
  addSubject,
  getSubjects,
  deleteSubject
} = require("../controllers/subjectController");

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

// only admin
router.post("/", authMiddleware, roleMiddleware("admin"), addSubject);
router.get("/", authMiddleware, getSubjects);
router.delete("/:id", authMiddleware, roleMiddleware("admin"), deleteSubject);

module.exports = router; 
