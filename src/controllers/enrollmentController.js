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
      select: "title slug image level duration shortDescription status category modules.id",
      populate: { path: "category", select: "name slug" },
    })
    .sort({ enrolledAt: -1 });
  const data = enrollments.map((enrollment) => {
    const item = enrollment.toObject();
    const courseHasLessons = Boolean(item.course?.modules?.length);
    if (item.course) delete item.course.modules;
    return { ...item, courseHasLessons };
  });
  res.json({ success: true, data: { enrollments: data } });
});

exports.updateProgress = asyncHandler(async (req, res) => {
  // student sirf apni enrolment update kar sakta hai
  const enrollment = await Enrollment.findOne({ _id: req.params.id, student: req.user._id });
  if (!enrollment) throw new AppError("Enrollment not found", 404);
  if (enrollment.status === "cancelled") throw new AppError("Enrollment is cancelled", 400);
  if (await Course.exists({ _id: enrollment.course, "modules.0": { $exists: true } })) {
    throw new AppError("Complete lessons to update course progress", 400);
  }

  enrollment.progress = Number(req.body.progress);
  enrollment.status = enrollment.progress === 100 ? "completed" : "active";
  await enrollment.save();
  res.json({ success: true, data: { enrollment } });
});

const getStudentEnrollment = async (id, studentId) => {
  const enrollment = await Enrollment.findOne({ _id: id, student: studentId }).populate("course");
  if (!enrollment) throw new AppError("Enrollment not found", 404);
  if (!enrollment.course) throw new AppError("Course not found", 404);
  if (enrollment.status === "cancelled") throw new AppError("Enrollment is cancelled", 400);
  return enrollment;
};

const safeQuestions = (questions) =>
  questions.map(({ id, prompt, options }) => ({ id, prompt, options }));

exports.getLearningContent = asyncHandler(async (req, res) => {
  const enrollment = await getStudentEnrollment(req.params.id, req.user._id);
  const course = enrollment.course.toObject();
  course.modules = course.modules.map((courseModule) => ({
    ...courseModule,
    questions: safeQuestions(courseModule.questions),
  }));
  course.finalAssessment = {
    instructions: course.finalAssessment.instructions,
    questions: safeQuestions(course.finalAssessment.questions),
  };

  res.json({ success: true, data: { enrollment, course } });
});

exports.completeLesson = asyncHandler(async (req, res) => {
  const enrollment = await getStudentEnrollment(req.params.id, req.user._id);
  const lessons = enrollment.course.modules.flatMap((courseModule) => courseModule.lessons);
  const lesson = lessons.find((item) => item.id === req.params.lessonId);
  if (!lesson) throw new AppError("Lesson not found", 404);

  const validLessonIds = new Set(lessons.map((item) => item.id));
  const completedIds = new Set(enrollment.completedLessonIds.filter((id) => validLessonIds.has(id)));
  completedIds.add(lesson.id);
  enrollment.completedLessonIds = [...completedIds];
  enrollment.lastLessonId = lesson.id;
  enrollment.progress = Math.round((completedIds.size / lessons.length) * 100);
  enrollment.status = enrollment.progress === 100 ? "completed" : "active";
  await enrollment.save();

  res.json({ success: true, data: { enrollment } });
});

exports.submitAssessment = asyncHandler(async (req, res) => {
  const enrollment = await getStudentEnrollment(req.params.id, req.user._id);
  const { assessmentId } = req.params;
  const questions = assessmentId === "final"
    ? enrollment.course.finalAssessment.questions
    : enrollment.course.modules.find((item) => item.id === assessmentId)?.questions;
  if (!questions || questions.length === 0) throw new AppError("Assessment not found", 404);

  const answers = req.body.answers;
  if (answers.length !== questions.length) {
    throw new AppError("Answer every question before submitting", 400);
  }

  const answerById = new Map(answers.map((answer) => [answer.questionId, answer.selectedAnswer]));
  if (answerById.size !== answers.length || questions.some((item) => !answerById.has(item.id))) {
    throw new AppError("Answers do not match this assessment", 400);
  }

  for (const item of questions) {
    const selected = answerById.get(item.id);
    if (!Number.isInteger(selected) || selected < 0 || selected >= item.options.length) {
      throw new AppError("An answer selection is invalid", 400);
    }
  }

  const correctCount = questions.filter((item) => answerById.get(item.id) === item.correctAnswer).length;
  const score = Math.round((correctCount / questions.length) * 100);
  enrollment.quizAttempts.push({
    assessmentId,
    answers: answers.map(({ questionId, selectedAnswer }) => ({ questionId, selectedAnswer })),
    score,
    submittedAt: new Date(),
  });
  await enrollment.save();

  const feedback = questions.map((item) => ({
    questionId: item.id,
    selectedAnswer: answerById.get(item.id),
    correctAnswer: item.correctAnswer,
    correct: answerById.get(item.id) === item.correctAnswer,
    explanation: item.explanation,
  }));
  res.json({ success: true, data: { score, feedback, attempt: enrollment.quizAttempts[enrollment.quizAttempts.length - 1] } });
});

exports.submitProject = asyncHandler(async (req, res) => {
  const enrollment = await getStudentEnrollment(req.params.id, req.user._id);
  if (!enrollment.course.practicalProject) throw new AppError("This course has no project submission", 404);
  const response = typeof req.body.response === "string" ? req.body.response.trim() : "";
  const resourceUrl = typeof req.body.resourceUrl === "string" ? req.body.resourceUrl.trim() : "";
  if (!response && !resourceUrl) throw new AppError("Provide a written response or project link", 400);

  enrollment.projectSubmission = { response, resourceUrl, submittedAt: new Date() };
  await enrollment.save();
  res.json({ success: true, data: { projectSubmission: enrollment.projectSubmission } });
});