const mongoose = require("mongoose");
const slugify = require("../utils/slugify");

const questionSchema = new mongoose.Schema(
  {
    id: { type: String, required: true },
    prompt: { type: String, required: true, trim: true },
    options: { type: [String], required: true, validate: (v) => v.length >= 2 },
    correctAnswer: {
      type: Number,
      required: true,
      min: 0,
      validate: {
        validator(value) {
          return Array.isArray(this.options) && value < this.options.length;
        },
        message: "Correct answer must match one of the question options",
      },
    },
    explanation: { type: String, required: true, trim: true },
  },
  { _id: false }
);

const lessonSchema = new mongoose.Schema(
  {
    id: { type: String, required: true },
    title: { type: String, required: true, trim: true },
    objectives: { type: [String], required: true, validate: (v) => v.length > 0 },
    explanation: { type: String, required: true, trim: true },
    terminology: [{
      term: { type: String, required: true, trim: true },
      definition: { type: String, required: true, trim: true },
    }],
    example: { type: String, required: true, trim: true },
    demonstration: { type: [String], required: true, validate: (v) => v.length > 0 },
    commonMistakes: { type: [String], required: true, validate: (v) => v.length > 0 },
    keyTakeaways: { type: [String], required: true, validate: (v) => v.length > 0 },
    exercise: { type: String, required: true, trim: true },
  },
  { _id: false }
);

const moduleSchema = new mongoose.Schema(
  {
    id: { type: String, required: true },
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    lessons: { type: [lessonSchema], required: true, validate: (v) => v.length > 0 },
    questions: { type: [questionSchema], default: [] },
  },
  { _id: false }
);

const practicalProjectSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    instructions: { type: String, required: true, trim: true },
    submissionFormat: { type: String, required: true, trim: true },
    criteria: { type: [String], required: true, validate: (v) => v.length > 0 },
  },
  { _id: false }
);

const courseSchema = new mongoose.Schema(
  {
    title: { type: String, required: [true, "Title is required"], trim: true, maxlength: 120 },
    slug: { type: String, unique: true, index: true },
    shortDescription: { type: String, required: true, trim: true, maxlength: 200 },
    description: { type: String, required: true, trim: true },
    image: { type: String, default: "" },
    category: { type: mongoose.Schema.Types.ObjectId, ref: "Category", required: true, index: true },
    level: { type: String, enum: ["beginner", "intermediate", "advanced"], required: true },
    duration: { type: String, required: true, trim: true }, // e.g. "4 weeks"
    learningOutcomes: { type: [String], default: [] },
    curriculumOverview: [{ title: { type: String, required: true }, description: { type: String, default: "" } }],
    modules: { type: [moduleSchema], default: [] },
    finalAssessment: {
      instructions: { type: String, default: "" },
      questions: { type: [questionSchema], default: [] },
    },
    practicalProject: { type: practicalProjectSchema, default: undefined },
    status: { type: String, enum: ["draft", "published", "archived"], default: "draft", index: true },
  },
  { timestamps: true }
);

courseSchema.index({ title: "text", shortDescription: "text" });

courseSchema.pre("validate", function () {
  if (this.isModified("title")) this.slug = slugify(this.title);
});

module.exports = mongoose.model("Course", courseSchema);