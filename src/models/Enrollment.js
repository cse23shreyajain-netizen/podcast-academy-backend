const mongoose = require("mongoose");

const enrollmentSchema = new mongoose.Schema(
  {
    student: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    course: { type: mongoose.Schema.Types.ObjectId, ref: "Course", required: true },
    status: { type: String, enum: ["active", "completed", "cancelled"], default: "active" },
    enrolledAt: { type: Date, default: Date.now },
    progress: { type: Number, min: 0, max: 100, default: 0 },
    completedLessonIds: { type: [String], default: [] },
    lastLessonId: { type: String, default: "" },
    quizAttempts: [{
      assessmentId: { type: String, required: true },
      answers: [{
        questionId: { type: String, required: true },
        selectedAnswer: { type: Number, required: true, min: 0 },
      }],
      score: { type: Number, required: true, min: 0, max: 100 },
      submittedAt: { type: Date, default: Date.now },
    }],
    projectSubmission: {
      response: { type: String, trim: true, maxlength: 10000 },
      resourceUrl: { type: String, trim: true, maxlength: 2000 },
      submittedAt: { type: Date },
    },
  },
  { timestamps: true }
);

// Duplicate enrolment DB level pe bhi block
enrollmentSchema.index({ student: 1, course: 1 }, { unique: true });

module.exports = mongoose.model("Enrollment", enrollmentSchema);