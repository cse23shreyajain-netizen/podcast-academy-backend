const { body } = require("express-validator");

const registerRules = [
  body("name").trim().isLength({ min: 2, max: 60 }).withMessage("Name must be 2-60 characters"),
  body("email").trim().isEmail().withMessage("Valid email required").normalizeEmail(),
  body("password")
    .isLength({ min: 8 }).withMessage("Password must be at least 8 characters")
    .matches(/[A-Za-z]/).withMessage("Password needs a letter")
    .matches(/\d/).withMessage("Password needs a number"),
  body("confirmPassword")
    .custom((v, { req }) => v === req.body.password).withMessage("Passwords do not match"),
];

const loginRules = [
  body("email").trim().isEmail().withMessage("Valid email required").normalizeEmail(),
  body("password").notEmpty().withMessage("Password required"),
];

const forgotPasswordRules = [
  body("email").trim().isEmail().withMessage("Valid email required").normalizeEmail(),
];

const resetPasswordRules = [
  body("email").trim().isEmail().withMessage("Valid email required").normalizeEmail(),
  body("code").isString().matches(/^\d{6}$/).withMessage("Enter the 6-digit reset code"),
  body("newPassword")
    .isLength({ min: 8 }).withMessage("Password must be at least 8 characters")
    .matches(/[A-Za-z]/).withMessage("Password needs a letter")
    .matches(/\d/).withMessage("Password needs a number")
    .custom((value) => Buffer.byteLength(value, "utf8") <= 72)
    .withMessage("Password must be no more than 72 UTF-8 bytes"),
];

module.exports = { registerRules, loginRules, forgotPasswordRules, resetPasswordRules };