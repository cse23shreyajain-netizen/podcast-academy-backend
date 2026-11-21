const router = require("express").Router();
const { register, login, logout, me } = require("../controllers/authController");
const { protect } = require("../middleware/auth");
const { authLimiter } = require("../middleware/rateLimiter");
const validate = require("../validators/validate");
const { registerRules, loginRules } = require("../validators/authValidator");

router.post("/register", authLimiter, registerRules, validate, register);
router.post("/login", authLimiter, loginRules, validate, login);
router.post("/logout", logout);
router.get("/me", protect, me);

module.exports = router;