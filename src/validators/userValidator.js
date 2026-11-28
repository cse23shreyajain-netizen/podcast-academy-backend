const { body } = require("express-validator");

const enrollRules = [body("courseId").isMongoId().withMessage("Valid courseId required")];

const progressRules = [
  body("progress").isInt({ min: 0, max: 100 }).withMessage("Progress must be 0-100"),
];

const profileRules = [
  body("name").trim().isLength({ min: 2, max: 60 }).withMessage("Name must be 2-60 characters"),
];

const passwordRules = [
  body("currentPassword").notEmpty().withMessage("Current password required"),
  body("newPassword")
    .isLength({ min: 8 }).withMessage("Password must be at least 8 characters")
    .matches(/[A-Za-z]/).withMessage("Password needs a letter")
    .matches(/\d/).withMessage("Password needs a number"),
];

const accountDeletionRules = [
  body("currentPassword").isString().notEmpty().withMessage("Current password required"),
  body("confirmation")
    .custom((value) => value === "DELETE")
    .withMessage("Type DELETE to confirm account deletion"),
];

const userStatusRules = [
  body("status").isIn(["active", "inactive"]).withMessage("Status must be active or inactive"),
];

const instructorCreateRules = [
  body("name").trim().isLength({ min: 2, max: 60 }).withMessage("Name must be 2-60 characters"),
  body("email").trim().isEmail().withMessage("Valid email required").normalizeEmail(),
  body("password")
    .isLength({ min: 8 }).withMessage("Password must be at least 8 characters")
    .matches(/[A-Za-z]/).withMessage("Password needs a letter")
    .matches(/\d/).withMessage("Password needs a number"),
];

const instructorUpdateRules = [
  body("name").optional().trim().isLength({ min: 2, max: 60 }).withMessage("Name must be 2-60 characters"),
  body("email").optional().trim().isEmail().withMessage("Valid email required").normalizeEmail(),
];

module.exports = {
  enrollRules, progressRules, profileRules, passwordRules, accountDeletionRules,
  userStatusRules, instructorCreateRules, instructorUpdateRules,
};