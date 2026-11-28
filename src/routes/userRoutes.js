const router = require("express").Router();
const { protect } = require("../middleware/auth");
const validate = require("../validators/validate");
const { profileRules, passwordRules, accountDeletionRules } = require("../validators/userValidator");
const { updateProfile, changePassword, deleteAccount } = require("../controllers/userController");

router.use(protect);

router.patch("/me", profileRules, validate, updateProfile);
router.patch("/me/password", passwordRules, validate, changePassword);
router.delete("/me", accountDeletionRules, validate, deleteAccount);

module.exports = router;