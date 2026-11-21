const router = require("express").Router();
const { getPublicCourses, getCourseBySlug } = require("../controllers/courseController");

router.get("/", getPublicCourses);
router.get("/:slug", getCourseBySlug);

module.exports = router;