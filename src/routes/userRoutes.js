const router = require("express").Router();
const { protect } = require("../middleware/auth");
const validate = require("../validators/validate");
const { profileRules, passwordRules } = require("../validators/userValidator");
const { updateProfile, changePassword } = require("../controllers/userController");

router.use(protect);

router.patch("/me", profileRules, validate, updateProfile);
router.patch("/me/password", passwordRules, validate, changePassword);

module.exports = router;