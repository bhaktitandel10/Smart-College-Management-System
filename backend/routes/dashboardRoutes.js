const router = require("express").Router();
const { getStats } = require("../controllers/dashboardController");
// const authMiddleware = require("../middleware/authMiddleware");

router.get("/", getStats);

module.exports = router;