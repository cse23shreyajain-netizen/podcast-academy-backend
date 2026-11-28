const assert = require("node:assert/strict");
const test = require("node:test");
const catalogue = require("./courseCatalog");
const assertLocalMongoUri = require("../utils/assertLocalMongoUri");
const { classifyCourse, validateCatalog } = require("./seedCourses");

test("catalog contains twelve courses across every category and level", () => {
  assert.doesNotThrow(() => validateCatalog(catalogue));
  assert.equal(catalogue.length, 12);

  const combinations = catalogue.map((course) => `${course.category}:${course.level}`);
  assert.equal(new Set(combinations).size, 12);
});

test("every course has detailed lessons, module quizzes, a final assessment, and a project", () => {
  for (const course of catalogue) {
    assert.ok(course.modules.length >= 4 && course.modules.length <= 6, course.title);
    for (const courseModule of course.modules) {
      assert.ok(courseModule.lessons.length > 0, `${course.title}: ${courseModule.title}`);
      assert.ok(courseModule.questions.length > 0, `${course.title}: ${courseModule.title}`);
      for (const lesson of courseModule.lessons) {
        assert.ok(lesson.explanation.trim());
        assert.ok(lesson.example.trim());
        assert.ok(lesson.exercise.trim());
        assert.ok(lesson.demonstration.length > 0);
      }
    }
    assert.ok(course.finalAssessment.questions.length > 0, course.title);
    assert.ok(course.practicalProject.instructions.trim(), course.title);
    assert.ok(course.practicalProject.criteria.length > 0, course.title);
  }
});

test("seeder skips an existing title without considering its stored content", () => {
  const result = classifyCourse(
    { title: "Mic Technique Basics" },
    [{ _id: "existing", title: "Mic Technique Basics" }],
    null
  );

  assert.deepEqual(result, { action: "skip" });
});

test("seeder aborts on ambiguous title and slug conflicts", () => {
  const source = { title: "A New Course" };

  assert.equal(classifyCourse(source, [{}, {}], null).action, "conflict");
  assert.equal(classifyCourse(source, [], { title: "Another Course" }).action, "conflict");
  assert.equal(classifyCourse(source, [], null).action, "create");
});

test("seed URI guard rejects hosted MongoDB connections without connecting", () => {
  assert.doesNotThrow(() => assertLocalMongoUri("mongodb://127.0.0.1:27017/podcast-academy-test"));
  assert.throws(
    () => assertLocalMongoUri("mongodb+srv://user:placeholder@cluster.example.mongodb.net/podcast-academy"),
    /local MongoDB instance/
  );
});
