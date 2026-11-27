const express = require("express");
const router = express.Router();
const { bootstrapLimiter } = require("../middleware/rateLimiter");
const bootstrapSecret = require("../middleware/bootstrapSecret");
const validate = require("../validators/validate");
const {
  rejectUnexpectedFields,
  bootstrapRules,
} = require("../validators/bootstrapValidator");
const { createBootstrapAdmin } = require("../controllers/bootstrapController");

const requireJson = (req, res, next) => {
  if (!req.is("application/json")) {
    return res.status(415).json({
      success: false,
      message: "Content-Type must be application/json",
    });
  }
  next();
};

router.use((req, res, next) => {
  res.set("Cache-Control", "no-store");
  next();
});

router.post(
  "/",
  bootstrapLimiter,
  requireJson,
  express.json({ limit: "4kb", strict: true }),
  bootstrapSecret,
  rejectUnexpectedFields,
  bootstrapRules,
  validate,
  createBootstrapAdmin
);

router.use((error, req, res, next) => {
  if (res.headersSent) return next(error);

  if (error.type === "entity.too.large") {
    return res.status(413).json({
      success: false,
      message: "Request body is too large",
    });
  }
  if (error.type === "entity.parse.failed") {
    return res.status(400).json({
      success: false,
      message: "Invalid JSON request",
    });
  }
  if (error.code === 11000 || error.statusCode === 409) {
    return res.status(409).json({
      success: false,
      message: "Provisioning is no longer available or the target account exists",
    });
  }
  if (error.statusCode === 503) {
    return res.status(503).json({
      success: false,
      message: "Provisioning preconditions are not satisfied",
    });
  }

  return res.status(500).json({
    success: false,
    message: "Provisioning request could not be completed",
  });
});

module.exports = router;
