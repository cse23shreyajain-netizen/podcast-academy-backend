const router = require("express").Router();
const { param, body } = require("express-validator");
const { protect, authorize } = require("../middleware/auth");
const validate = require("../validators/validate");
const { mongoId } = require("../validators/catalogValidator");
const { enrollRules, progressRules } = require("../validators/userValidator");
const {
  enroll,
  getMyEnrollments,
  updateProgress,
  getLearningContent,
  completeLesson,
  submitAssessment,
  submitProject,
} = require("../controllers/enrollmentController");

router.use(protect, authorize("student"));

router.post("/", enrollRules, validate, enroll);
router.get("/my", getMyEnrollments);
router.get("/:id/learning", param("id").isMongoId(), validate, getLearningContent);
router.post(
  "/:id/lessons/:lessonId/complete",
  param("id").isMongoId(),
  param("lessonId").matches(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  validate,
  completeLesson
);
router.post(
  "/:id/assessments/:assessmentId",
  param("id").isMongoId(),
  param("assessmentId").matches(/^(final|[a-z0-9]+(?:-[a-z0-9]+)*)$/),
  body("answers").isArray({ min: 1 }),
  body("answers.*.questionId").matches(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  body("answers.*.selectedAnswer").isInt({ min: 0 }),
  validate,
  submitAssessment
);
router.put(
  "/:id/project",
  param("id").isMongoId(),
  body("response").optional().isString().isLength({ max: 10000 }),
  body("resourceUrl").optional().isURL({ require_protocol: true }).isLength({ max: 2000 }),
  validate,
  submitProject
);
router.patch("/:id/progress", mongoId, progressRules, validate, updateProgress);

module.exports = router;