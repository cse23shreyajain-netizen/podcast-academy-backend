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

const contactRules = [
  body("name").trim().isLength({ min: 2, max: 80 }).withMessage("Name must be 2-80 characters"),
  body("email").trim().isEmail().withMessage("Valid email required").normalizeEmail(),
  body("subject").trim().isLength({ min: 3, max: 120 }).withMessage("Subject must be 3-120 characters"),
  body("message").trim().isLength({ min: 10, max: 2000 }).withMessage("Message must be 10-2000 characters"),
];

module.exports = { mongoId, categoryRules, courseRules, statusRules, contactRules };