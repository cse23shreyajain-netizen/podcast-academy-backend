const { body } = require("express-validator");

const rejectUnexpectedFields = (req, res, next) => {
  const allowedFields = new Set(["password", "confirmPassword"]);
  const bodyFields =
    req.body && typeof req.body === "object" && !Array.isArray(req.body)
      ? Object.keys(req.body)
      : [];

  if (
    !req.body ||
    typeof req.body !== "object" ||
    Array.isArray(req.body) ||
    bodyFields.some((field) => !allowedFields.has(field))
  ) {
    return res.status(400).json({
      success: false,
      message: "Invalid provisioning request",
    });
  }

  next();
};

const bootstrapRules = [
  body("password")
    .isString()
    .withMessage("Password must be a string")
    .bail()
    .isLength({ min: 12 })
    .withMessage("Password must be at least 12 characters")
    .bail()
    .matches(/[a-z]/)
    .withMessage("Password needs a lowercase letter")
    .bail()
    .matches(/[A-Z]/)
    .withMessage("Password needs an uppercase letter")
    .bail()
    .matches(/\d/)
    .withMessage("Password needs a number")
    .bail()
    .matches(/[^A-Za-z0-9\s]/)
    .withMessage("Password needs a symbol")
    .bail()
    .custom((value) => Buffer.byteLength(value, "utf8") <= 72)
    .withMessage("Password exceeds the supported length"),
  body("confirmPassword")
    .isString()
    .withMessage("Password confirmation must be a string")
    .bail()
    .custom((value, { req }) => value === req.body.password)
    .withMessage("Passwords do not match"),
];

module.exports = { rejectUnexpectedFields, bootstrapRules };
