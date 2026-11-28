const mongoose = require("mongoose");
const Category = require("../models/Category");
const Course = require("../models/Course");
const assertLocalMongoUri = require("../utils/assertLocalMongoUri");
const catalogue = require("./courseCatalog");
const slugify = require("../utils/slugify");

const expectedCategories = [
  "Studio Microphone Technique",
  "Audio Leveling",
  "Narrative Storytelling",
  "Distribution Setups",
];
const expectedLevels = ["beginner", "intermediate", "advanced"];
const normalizeTitle = (title) => title.trim().toLocaleLowerCase("en-US");

const validateCatalog = (courses) => {
  if (!Array.isArray(courses) || courses.length !== 12) {
    throw new Error("Course catalog must contain exactly 12 courses");
  }

  const combinations = new Set();
  const titles = new Set();

  for (const course of courses) {
    const titleKey = normalizeTitle(course.title);
    const combination = `${course.category}:${course.level}`;
    if (titles.has(titleKey)) throw new Error(`Duplicate course title in catalog: ${course.title}`);
    if (!expectedCategories.includes(course.category) || !expectedLevels.includes(course.level)) {
      throw new Error(`Invalid category or level in catalog: ${course.title}`);
    }
    if (combinations.has(combination)) throw new Error(`Duplicate category and level in catalog: ${combination}`);
    if (!Array.isArray(course.modules) || course.modules.length < 4 || course.modules.length > 6) {
      throw new Error(`${course.title} must contain 4 to 6 modules`);
    }
    if (!course.finalAssessment?.questions?.length || !course.practicalProject?.criteria?.length) {
      throw new Error(`${course.title} must include a final assessment and practical project`);
    }

    const moduleIds = new Set();
    for (const courseModule of course.modules) {
      if (!courseModule.id || moduleIds.has(courseModule.id)) {
        throw new Error(`${course.title} has a missing or duplicate module ID`);
      }
      if (!courseModule.title?.trim() || !courseModule.description?.trim()) {
        throw new Error(`${course.title} has a module without a title or overview`);
      }
      if (!Array.isArray(courseModule.lessons) || courseModule.lessons.length === 0) {
        throw new Error(`${course.title} has a module without lessons`);
      }
      const lessonIds = new Set();
      for (const lesson of courseModule.lessons) {
        if (!lesson.id || lessonIds.has(lesson.id)) {
          throw new Error(`${course.title} has a missing or duplicate lesson ID`);
        }
        if (
          !lesson.title?.trim()
          || !lesson.explanation?.trim()
          || !lesson.example?.trim()
          || !lesson.exercise?.trim()
          || !lesson.objectives?.length
          || !lesson.demonstration?.length
          || !lesson.terminology?.length
          || !lesson.commonMistakes?.length
          || !lesson.keyTakeaways?.length
        ) {
          throw new Error(`${course.title} has a lesson missing detailed learning content`);
        }
        lessonIds.add(lesson.id);
      }
      if (!Array.isArray(courseModule.questions) || courseModule.questions.length === 0) {
        throw new Error(`${course.title} has a module without a knowledge check`);
      }
      for (const item of courseModule.questions) {
        if (
          !item.id
          || !item.prompt?.trim()
          || !item.options?.length
          || !Number.isInteger(item.correctAnswer)
          || item.correctAnswer < 0
          || item.correctAnswer >= item.options.length
          || !item.explanation?.trim()
        ) {
          throw new Error(`${course.title} has an incomplete module knowledge check`);
        }
      }
      moduleIds.add(courseModule.id);
    }

    titles.add(titleKey);
    combinations.add(combination);
  }

  for (const category of expectedCategories) {
    for (const level of expectedLevels) {
      if (!combinations.has(`${category}:${level}`)) {
        throw new Error(`Course catalog is missing ${level} for ${category}`);
      }
    }
  }
};

const classifyCourse = (source, matchingCourses, slugMatch) => {
  if (matchingCourses.length > 1) {
    return { action: "conflict", reason: `Multiple existing courses match "${source.title}"` };
  }
  if (matchingCourses.length === 1) return { action: "skip" };
  if (slugMatch) {
    return { action: "conflict", reason: `Course slug for "${source.title}" is already in use` };
  }
  return { action: "create" };
};

const run = async (uri = process.env.MONGO_URI) => {
  validateCatalog(catalogue);
  assertLocalMongoUri(uri);
  await mongoose.connect(uri);

  const categories = new Map();
  for (const courseData of catalogue) {
    if (!categories.has(courseData.category)) {
      const category = await Category.findOne({ name: courseData.category });
      if (!category) throw new Error(`Category "${courseData.category}" not found. Run: npm run seed`);
      categories.set(courseData.category, category);
    }
  }

  let created = 0;
  let skipped = 0;

  for (const source of catalogue) {
    const category = categories.get(source.category);
    const values = {
      title: source.title,
      shortDescription: source.shortDescription,
      description: source.description,
      category: category._id,
      level: source.level,
      duration: source.duration,
      learningOutcomes: source.learningOutcomes,
      curriculumOverview: source.modules.map(({ title, description }) => ({ title, description })),
      modules: source.modules,
      finalAssessment: source.finalAssessment,
      practicalProject: source.practicalProject,
      status: "published",
    };

    const titlePattern = new RegExp(`^${source.title.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}$`, "i");
    const matches = await Course.find({ title: titlePattern }).select("_id title").lean();
    const slugMatch = await Course.findOne({ slug: slugify(source.title) }).select("_id title").lean();
    const decision = classifyCourse(source, matches, slugMatch);

    if (decision.action === "conflict") {
      throw new Error(`${decision.reason}; no existing document was changed`);
    }
    if (decision.action === "skip") {
      skipped++;
      continue;
    }

    try {
      await Course.create(values);
      created++;
    } catch (error) {
      if (error.code === 11000) {
        throw new Error(`A concurrent or existing course conflicts with "${source.title}"; no existing document was changed`);
      }
      throw error;
    }
  }

  console.log(`Course seed complete. Created: ${created}; skipped existing: ${skipped}; existing courses were not changed.`);
};

if (require.main === module) {
  require("dotenv").config();
  run()
    .catch((error) => {
      console.error(`Course seed failed: ${error.message}`);
      process.exitCode = 1;
    })
    .finally(async () => {
      if (mongoose.connection.readyState !== 0) await mongoose.disconnect();
    });
}

module.exports = { classifyCourse, run, validateCatalog };
