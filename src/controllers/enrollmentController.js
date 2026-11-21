const Enrollment = require("../models/Enrollment");
const Course = require("../models/Course");
const AppError = require("../utils/AppError");
const asyncHandler = require("../utils/asyncHandler");

exports.enroll = asyncHandler(async (req, res) => {
  const course = await Course.findOne({ _id: req.body.courseId, status: "published" });
  if (!course) throw new AppError("Course not available", 404);

  if (await Enrollment.exists({ student: req.user._id, course: course._id })) {
    throw new AppError("You are already enrolled in this course", 409);
  }

  const enrollment = await Enrollment.create({ student: req.user._id, course: course._id });
  res.status(201).json({ success: true, data: { enrollment } });
});

exports.getMyEnrollments = asyncHandler(async (req, res) => {
  const enrollments = await Enrollment.find({ student: req.user._id })
    .populate({
      path: "course",
      select: "title slug image level duration shortDescription status category",
      populate: { path: "category", select: "name slug" },
    })
    .sort({ enrolledAt: -1 });
  res.json({ success: true, data: { enrollments } });
});

exports.updateProgress = asyncHandler(async (req, res) => {
  // student sirf apni enrolment update kar sakta hai
  const enrollment = await Enrollment.findOne({ _id: req.params.id, student: req.user._id });
  if (!enrollment) throw new AppError("Enrollment not found", 404);
  if (enrollment.status === "cancelled") throw new AppError("Enrollment is cancelled", 400);

  enrollment.progress = Number(req.body.progress);
  enrollment.status = enrollment.progress === 100 ? "completed" : "active";
  await enrollment.save();
  res.json({ success: true, data: { enrollment } });
});