const { body, param } = require("express-validator");

const mongoId = param("id").isMongoId().withMessage("Invalid ID");

const categoryRules = [
  body("name").trim().isLength({ min: 2, max: 80 }).withMessage("Name must be 2-80 characters"),
  body("description").optional().trim().isLength({ max: 300 }).withMessage("Description max 300 characters"),
];

const courseRules = [
  body("title").trim().isLength({ min: 3, max: 120 }).withMessage("Title must be 3-120 characters"),
  body("shortDescription").trim().isLength({ min: 10, max: 200 }).withMessage("Short description must be 10-200 characters"),
  body("description").trim().isLength({ min: 20 }).withMessage("Description must be at least 20 characters"),
  body("category").isMongoId().withMessage("Valid category required"),
  body("level").isIn(["beginner", "intermediate", "advanced"]).withMessage("Invalid level"),
  body("duration").trim().notEmpty().withMessage("Duration required"),
  body("image").optional().isString().trim(),
  body("learningOutcomes").optional().isArray().withMessage("Learning outcomes must be an array"),
  body("learningOutcomes.*").isString().trim().notEmpty().withMessage("Outcome cannot be empty"),
  body("curriculumOverview").optional().isArray(),
  body("curriculumOverview.*.title").trim().notEmpty().withMessage("Curriculum item title required"),
  body("status").optional().isIn(["draft", "published", "archived"]).withMessage("Invalid status"),
];

const statusRules = [
  body("status").isIn(["draft", "published", "archived"]).withMessage("Invalid status"),
];

const courseContentRules = [
  body("modules").isArray({ min: 1 }).withMessage("At least one module is required"),
  body("modules.*.id").matches(/^[a-z0-9]+(?:-[a-z0-9]+)*$/).withMessage("Invalid module ID"),
  body("modules.*.title").trim().notEmpty().withMessage("Module title is required"),
  body("modules.*.description").trim().notEmpty().withMessage("Module description is required"),
  body("modules.*.lessons").isArray({ min: 1 }).withMessage("Each module needs at least one lesson"),
  body("modules.*.lessons.*.id").matches(/^[a-z0-9]+(?:-[a-z0-9]+)*$/).withMessage("Invalid lesson ID"),
  body("modules.*.lessons.*.title").trim().notEmpty().withMessage("Lesson title is required"),
  body("modules.*.lessons.*.objectives").isArray({ min: 1 }).withMessage("Lesson objectives are required"),
  body("modules.*.lessons.*.explanation").trim().isLength({ min: 80 }).withMessage("Lesson explanation must be at least 80 characters"),
  body("modules.*.lessons.*.terminology").isArray({ min: 1 }).withMessage("Lesson terminology is required"),
  body("modules.*.lessons.*.example").trim().notEmpty().withMessage("Lesson example is required"),
  body("modules.*.lessons.*.demonstration").isArray({ min: 1 }).withMessage("Lesson demonstration steps are required"),
  body("modules.*.lessons.*.commonMistakes").isArray({ min: 1 }).withMessage("Common mistakes are required"),
  body("modules.*.lessons.*.keyTakeaways").isArray({ min: 1 }).withMessage("Lesson takeaways are required"),
  body("modules.*.lessons.*.exercise").trim().notEmpty().withMessage("Lesson exercise is required"),
  body("modules.*.questions").isArray({ min: 1 }).withMessage("Every module needs a knowledge check"),
  body("modules.*.questions.*.id").matches(/^[a-z0-9]+(?:-[a-z0-9]+)*$/).withMessage("Invalid question ID"),
  body("modules.*.questions.*.prompt").trim().notEmpty().withMessage("Question prompt is required"),
  body("modules.*.questions.*.options").isArray({ min: 2 }).withMessage("Questions need at least two options"),
  body("modules.*.questions.*.correctAnswer").isInt({ min: 0 }).withMessage("Correct answer index is required"),
  body("modules.*.questions.*.explanation").trim().notEmpty().withMessage("Answer explanation is required"),
  body("finalAssessment.instructions").trim().notEmpty().withMessage("Final assessment instructions are required"),
  body("finalAssessment.questions").isArray({ min: 1 }).withMessage("Final assessment questions are required"),
  body("finalAssessment.questions.*.id").matches(/^[a-z0-9]+(?:-[a-z0-9]+)*$/).withMessage("Invalid final question ID"),
  body("finalAssessment.questions.*.prompt").trim().notEmpty().withMessage("Final question prompt is required"),
  body("finalAssessment.questions.*.options").isArray({ min: 2 }).withMessage("Questions need at least two options"),
  body("finalAssessment.questions.*.correctAnswer").isInt({ min: 0 }).withMessage("Correct answer index is required"),
  body("finalAssessment.questions.*.explanation").trim().notEmpty().withMessage("Answer explanation is required"),
  body("practicalProject.title").trim().notEmpty().withMessage("Project title is required"),
  body("practicalProject.instructions").trim().notEmpty().withMessage("Project instructions are required"),
  body("practicalProject.submissionFormat").trim().notEmpty().withMessage("Project submission format is required"),
  body("practicalProject.criteria").isArray({ min: 1 }).withMessage("Project criteria are required"),
];

const contactRules = [
  body("name").trim().isLength({ min: 2, max: 80 }).withMessage("Name must be 2-80 characters"),
  body("email").trim().isEmail().withMessage("Valid email required").normalizeEmail(),
  body("subject").trim().isLength({ min: 3, max: 120 }).withMessage("Subject must be 3-120 characters"),
  body("message").trim().isLength({ min: 10, max: 2000 }).withMessage("Message must be 10-2000 characters"),
];

module.exports = { mongoId, categoryRules, courseRules, statusRules, courseContentRules, contactRules };