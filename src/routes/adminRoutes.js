const router = require("express").Router();
const { protect, authorize } = require("../middleware/auth");
const validate = require("../validators/validate");
const { mongoId, categoryRules, courseRules, statusRules, courseContentRules } = require("../validators/catalogValidator");
const course = require("../controllers/courseController");
const category = require("../controllers/categoryController");
const admin = require("../controllers/adminController");
const { userStatusRules, instructorCreateRules, instructorUpdateRules } = require("../validators/userValidator");

router.use(protect, authorize("admin")); // neeche ke SAARE routes admin-only

// Courses
router.get("/courses", course.getAdminCourses);

router.get("/courses/:id", mongoId, validate, course.getAdminCourseById);
router.post("/courses", courseRules, validate, course.createCourse);
router.put("/courses/:id", mongoId, courseRules, validate, course.updateCourse);
router.put("/courses/:id/content", mongoId, courseContentRules, validate, course.updateCourseContent);
router.patch("/courses/:id/status", mongoId, statusRules, validate, course.updateCourseStatus);
router.delete("/courses/:id", mongoId, validate, course.deleteCourse);

// Categories
router.get("/categories", category.getCategories);
router.post("/categories", categoryRules, validate, category.createCategory);
router.put("/categories/:id", mongoId, categoryRules, validate, category.updateCategory);
router.delete("/categories/:id", mongoId, validate, category.deleteCategory);

// Dashboard
router.get("/stats", admin.getStats);

// Students
router.get("/students", admin.getStudents);
router.get("/students/:id", mongoId, validate, admin.getStudentById);

// Instructors
router.get("/instructors", admin.getInstructors);
router.post("/instructors", instructorCreateRules, validate, admin.createInstructor);
router.put("/instructors/:id", mongoId, instructorUpdateRules, validate, admin.updateInstructor);

// Activate / deactivate (student ya instructor)
router.patch("/users/:id/status", mongoId, userStatusRules, validate, admin.setUserStatus);

// Enrollments
router.get("/enrollments", admin.getEnrollments);

module.exports = router;