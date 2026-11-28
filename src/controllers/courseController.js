const Course = require("../models/Course");
const Category = require("../models/Category");
const Enrollment = require("../models/Enrollment");
const AppError = require("../utils/AppError");
const asyncHandler = require("../utils/asyncHandler");

const escapeRegex = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// Sirf yeh fields body se lete hain (mass-assignment se bachne ke liye)
const pickCourseFields = (body) => {
  const fields = ["title", "shortDescription", "description", "image", "category",
    "level", "duration", "learningOutcomes", "curriculumOverview", "modules",
    "finalAssessment", "practicalProject", "status"];
  const data = {};
  fields.forEach((f) => { if (body[f] !== undefined) data[f] = body[f]; });
  return data;
};

const buildFilter = async (query, publicOnly) => {
  const filter = {};
  if (publicOnly) filter.status = "published";
  else if (typeof query.status === "string" && query.status) filter.status = query.status;

  if (typeof query.level === "string" && query.level) filter.level = query.level;

  if (typeof query.search === "string" && query.search.trim()) {
    const rx = new RegExp(escapeRegex(query.search.trim()), "i");
    filter.$or = [{ title: rx }, { shortDescription: rx }];
  }

  if (typeof query.category === "string" && query.category) {
    const cat = await Category.findOne({ slug: query.category });
    filter.category = cat ? cat._id : null;
  }
  return filter;
};

const listHandler = (publicOnly) =>
  asyncHandler(async (req, res) => {
    const page = Math.max(parseInt(req.query.page) || 1, 1);
    const limit = Math.min(Math.max(parseInt(req.query.limit) || 9, 1), 50);
    const filter = await buildFilter(req.query, publicOnly);

    const [courses, total] = await Promise.all([
      Course.find(filter)
        .select("-modules -finalAssessment -practicalProject")
        .populate("category", "name slug")
        .sort({ createdAt: -1 })
        .skip((page - 1) * limit)
        .limit(limit),
      Course.countDocuments(filter),
    ]);

    res.json({
      success: true,
      data: { courses, pagination: { page, limit, total, pages: Math.ceil(total / limit) } },
    });
  });

// ---------- Public ----------
exports.getPublicCourses = listHandler(true);

exports.getCourseBySlug = asyncHandler(async (req, res) => {
  const course = await Course.findOne({ slug: req.params.slug, status: "published" })
    .populate("category", "name slug");
  if (!course) throw new AppError("Course not found", 404);
  const publicCourse = course.toObject();
  publicCourse.modules = publicCourse.modules.map(({ id, title, description, lessons }) => ({
    id,
    title,
    description,
    lessons: lessons.map(({ id: lessonId, title: lessonTitle }) => ({ id: lessonId, title: lessonTitle })),
  }));
  delete publicCourse.finalAssessment;
  delete publicCourse.practicalProject;
  res.json({ success: true, data: { course: publicCourse } });
});

// ---------- Admin ----------

exports.getAdminCourseById = asyncHandler(async (req, res) => {
  const course = await Course.findById(req.params.id).populate("category", "name slug");
  if (!course) throw new AppError("Course not found", 404);
  res.json({ success: true, data: { course } });
});
exports.getAdminCourses = listHandler(false);

exports.createCourse = asyncHandler(async (req, res) => {
  const data = pickCourseFields(req.body);
  if (!(await Category.exists({ _id: data.category }))) throw new AppError("Category not found", 404);

  const course = await Course.create(data);
  res.status(201).json({ success: true, data: { course } });
});

exports.updateCourse = asyncHandler(async (req, res) => {
  const course = await Course.findById(req.params.id);
  if (!course) throw new AppError("Course not found", 404);

  const data = pickCourseFields(req.body);
  if (data.category && !(await Category.exists({ _id: data.category }))) {
    throw new AppError("Category not found", 404);
  }

  Object.assign(course, data);
  await course.save(); // save() se slug hook chalta hai
  res.json({ success: true, data: { course } });
});

exports.updateCourseContent = asyncHandler(async (req, res) => {
  const course = await Course.findById(req.params.id);
  if (!course) throw new AppError("Course not found", 404);

  course.modules = req.body.modules;
  course.finalAssessment = req.body.finalAssessment;
  course.practicalProject = req.body.practicalProject;
  course.curriculumOverview = req.body.modules.map(({ title, description }) => ({ title, description }));
  await course.save();

  res.json({ success: true, data: { course } });
});

exports.updateCourseStatus = asyncHandler(async (req, res) => {
  const course = await Course.findById(req.params.id);
  if (!course) throw new AppError("Course not found", 404);

  course.status = req.body.status;
  await course.save();
  res.json({ success: true, data: { course } });
});

exports.deleteCourse = asyncHandler(async (req, res) => {
  const course = await Course.findById(req.params.id);
  if (!course) throw new AppError("Course not found", 404);

  // Safe delete: enrolments hain toh delete nahi, archive karo
  const enrolled = await Enrollment.countDocuments({ course: course._id });
  if (enrolled > 0) {
    course.status = "archived";
    await course.save();
    return res.json({ success: true, message: "Course has enrolments, so it was archived instead" });
  }

  await course.deleteOne();
  res.json({ success: true, message: "Course deleted" });
});