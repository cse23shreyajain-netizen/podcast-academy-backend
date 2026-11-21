const mongoose = require("mongoose");
const slugify = require("../utils/slugify");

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
    status: { type: String, enum: ["draft", "published", "archived"], default: "draft", index: true },
  },
  { timestamps: true }
);

courseSchema.index({ title: "text", shortDescription: "text" });

courseSchema.pre("validate", function () {
  if (this.isModified("title")) this.slug = slugify(this.title);
});

module.exports = mongoose.model("Course", courseSchema);