const router = require("express").Router();
const { protect, authorize } = require("../middleware/auth");
const validate = require("../validators/validate");
const { mongoId } = require("../validators/catalogValidator");
const { enrollRules, progressRules } = require("../validators/userValidator");
const { enroll, getMyEnrollments, updateProgress } = require("../controllers/enrollmentController");

router.use(protect, authorize("student"));

router.post("/", enrollRules, validate, enroll);
router.get("/my", getMyEnrollments);
router.patch("/:id/progress", mongoId, progressRules, validate, updateProgress);

module.exports = router;