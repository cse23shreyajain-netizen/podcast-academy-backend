const router = require("express").Router();
const {
  register,
  login,
  logout,
  me,
  requestPasswordReset,
  resetPassword,
} = require("../controllers/authController");
const { protect } = require("../middleware/auth");
const { authLimiter } = require("../middleware/rateLimiter");
const validate = require("../validators/validate");
const {
  registerRules,
  loginRules,
  forgotPasswordRules,
  resetPasswordRules,
} = require("../validators/authValidator");

router.post("/register", authLimiter, registerRules, validate, register);
router.post("/login", authLimiter, loginRules, validate, login);
router.post("/forgot-password", authLimiter, forgotPasswordRules, validate, requestPasswordReset);
router.post("/reset-password", authLimiter, resetPasswordRules, validate, resetPassword);
router.post("/logout", logout);
router.get("/me", protect, me);

module.exports = router;