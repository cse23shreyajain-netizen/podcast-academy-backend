const User = require("../models/User");
const Course = require("../models/Course");
const Enrollment = require("../models/Enrollment");
const AppError = require("../utils/AppError");
const asyncHandler = require("../utils/asyncHandler");

const escapeRegex = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const paginate = (query) => {
  const page = Math.max(parseInt(query.page) || 1, 1);
  const limit = Math.min(Math.max(parseInt(query.limit) || 10, 1), 50);
  return { page, limit, skip: (page - 1) * limit };
};

// ---------- Dashboard stats ----------
exports.getStats = asyncHandler(async (req, res) => {
  const [totalStudents, totalInstructors, totalCourses, publishedCourses, draftCourses,
    totalEnrollments, recentStudents, recentEnrollments] = await Promise.all([
    User.countDocuments({ role: "student" }),
    User.countDocuments({ role: "instructor" }),
    Course.countDocuments(),
    Course.countDocuments({ status: "published" }),
    Course.countDocuments({ status: "draft" }),
    Enrollment.countDocuments(),
    User.find({ role: "student" }).sort({ createdAt: -1 }).limit(5).select("name email createdAt"),
    Enrollment.find().sort({ enrolledAt: -1 }).limit(5)
      .populate("student", "name email").populate("course", "title"),
  ]);

  res.json({
    success: true,
    data: {
      stats: { totalStudents, totalInstructors, totalCourses, publishedCourses, draftCourses, totalEnrollments },
      recentStudents,
      recentEnrollments,
    },
  });
});

// ---------- Users (students / instructors) ----------
const listUsers = (role) =>
  asyncHandler(async (req, res) => {
    const { page, limit, skip } = paginate(req.query);
    const filter = { role };
    if (typeof req.query.search === "string" && req.query.search.trim()) {
      const rx = new RegExp(escapeRegex(req.query.search.trim()), "i");
      filter.$or = [{ name: rx }, { email: rx }];
    }
    const [users, total] = await Promise.all([
      User.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit),
      User.countDocuments(filter),
    ]);
    res.json({ success: true, data: { users, pagination: { page, limit, total, pages: Math.ceil(total / limit) } } });
  });

exports.getStudents = listUsers("student");
exports.getInstructors = listUsers("instructor");

exports.getStudentById = asyncHandler(async (req, res) => {
  const student = await User.findOne({ _id: req.params.id, role: "student" });
  if (!student) throw new AppError("Student not found", 404);
  const enrollments = await Enrollment.find({ student: student._id })
    .populate("course", "title slug").sort({ enrolledAt: -1 });
  res.json({ success: true, data: { student, enrollments } });
});

exports.setUserStatus = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) throw new AppError("User not found", 404);
  if (user.role === "admin") throw new AppError("Admin accounts cannot be changed here", 403);

  user.status = req.body.status;
  await user.save();
  res.json({ success: true, data: { user } });
});

// ---------- Instructors ----------
exports.createInstructor = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;
  if (await User.exists({ email })) throw new AppError("Email already registered", 409);
  const user = await User.create({ name, email, password, role: "instructor" });
  res.status(201).json({ success: true, data: { user } });
});

exports.updateInstructor = asyncHandler(async (req, res) => {
  const user = await User.findOne({ _id: req.params.id, role: "instructor" });
  if (!user) throw new AppError("Instructor not found", 404);

  if (req.body.email && req.body.email !== user.email) {
    if (await User.exists({ email: req.body.email })) throw new AppError("Email already registered", 409);
    user.email = req.body.email;
  }
  if (req.body.name) user.name = req.body.name;
  await user.save();
  res.json({ success: true, data: { user } });
});

// ---------- Enrollments ----------
exports.getEnrollments = asyncHandler(async (req, res) => {
  const { page, limit, skip } = paginate(req.query);
  const filter = {};

  if (req.query.course) filter.course = req.query.course;
  if (req.query.student) filter.student = req.query.student;

  if (typeof req.query.search === "string" && req.query.search.trim()) {
    const rx = new RegExp(escapeRegex(req.query.search.trim()), "i");
    const users = await User.find({ $or: [{ name: rx }, { email: rx }] }).select("_id");
    filter.student = { $in: users.map((u) => u._id) };
  }

  const [enrollments, total] = await Promise.all([
    Enrollment.find(filter).sort({ enrolledAt: -1 }).skip(skip).limit(limit)
      .populate("student", "name email").populate("course", "title slug"),
    Enrollment.countDocuments(filter),
  ]);
  res.json({ success: true, data: { enrollments, pagination: { page, limit, total, pages: Math.ceil(total / limit) } } });
});