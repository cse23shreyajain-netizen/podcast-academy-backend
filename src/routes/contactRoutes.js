const router = require("express").Router();
const { submitEnquiry } = require("../controllers/contactController");
const { contactLimiter } = require("../middleware/rateLimiter");
const validate = require("../validators/validate");
const { contactRules } = require("../validators/catalogValidator");

router.post("/", contactLimiter, contactRules, validate, submitEnquiry);

module.exports = router;