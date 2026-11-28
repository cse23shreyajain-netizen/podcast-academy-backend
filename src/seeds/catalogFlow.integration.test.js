const assert = require("node:assert/strict");
const crypto = require("node:crypto");
const { after, before, test } = require("node:test");
const mongoose = require("mongoose");
const assertLocalMongoUri = require("../utils/assertLocalMongoUri");

assertLocalMongoUri(process.env.MONGO_URI);
const databaseName = decodeURIComponent(new URL(process.env.MONGO_URI).pathname.slice(1));
if (!databaseName.startsWith("podcast-academy-seed-test-")) {
  throw new Error("Integration tests require a dedicated podcast-academy-seed-test-* database");
}

process.env.NODE_ENV = "test";
process.env.CLIENT_URL = "http://localhost:3000";
process.env.JWT_SECRET = crypto.randomBytes(32).toString("hex");
process.env.JWT_EXPIRES_IN = "30m";

const app = require("../app");
const Category = require("../models/Category");
const Course = require("../models/Course");
const Enrollment = require("../models/Enrollment");
const User = require("../models/User");
const catalogue = require("./courseCatalog");

let server;
let baseUrl;
let baseline;

const request = async (method, path, body, cookie) => {
  const headers = {};
  if (body !== undefined) headers["content-type"] = "application/json";
  if (cookie) headers.cookie = cookie;
  const response = await fetch(`${baseUrl}${path}`, {
    method,
    headers,
    body: body === undefined ? undefined : JSON.stringify(body),
    signal: AbortSignal.timeout(10000),
  });
  const text = await response.text();
  return {
    status: response.status,
    data: text ? JSON.parse(text) : {},
    cookie: response.headers.get("set-cookie")?.split(";")[0],
  };
};

before(async () => {
  await mongoose.connect(process.env.MONGO_URI, { serverSelectionTimeoutMS: 5000 });
  assert.equal(await Category.countDocuments(), 4, "test database must contain the four catalog categories");
  assert.equal(await Course.countDocuments({ status: "published" }), 12, "test database must contain the seeded catalog");
  baseline = {
    students: await User.countDocuments({ role: "student" }),
    instructors: await User.countDocuments({ role: "instructor" }),
    courses: await Course.countDocuments(),
    publishedCourses: await Course.countDocuments({ status: "published" }),
    draftCourses: await Course.countDocuments({ status: "draft" }),
    archivedCourses: await Course.countDocuments({ status: "archived" }),
    enrollments: await Enrollment.countDocuments(),
  };
  server = app.listen(0);
  await new Promise((resolve, reject) => {
    server.once("listening", resolve);
    server.once("error", reject);
  });
  baseUrl = `http://127.0.0.1:${server.address().port}`;
});

after(async () => {
  if (server) {
    server.closeAllConnections();
    await new Promise((resolve) => server.close(resolve));
  }
  if (mongoose.connection.readyState) await mongoose.disconnect();
});

test("public catalog and student/admin learning flows work against local test data", async () => {
  const category = await Category.findOne();
  await Course.create({
    title: `Isolated Draft ${crypto.randomUUID()}`,
    shortDescription: "A private test draft course",
    description: "This draft verifies that public catalog listings exclude drafts.",
    category: category._id,
    level: "beginner",
    duration: "1 week",
    status: "draft",
  });

  const email = `student-${crypto.randomUUID()}@example.test`;
  const password = `Student-${crypto.randomUUID()}7`;
  let result = await request("POST", "/api/auth/register", {
    name: "Flow Test Student",
    email,
    password,
    confirmPassword: password,
  });
  assert.equal(result.status, 201);
  assert.equal(result.data.data.user.role, "student");
  const studentId = result.data.data.user.id;
  let studentCookie = result.cookie;
  assert.ok(studentCookie);

  assert.equal((await request("POST", "/api/auth/logout", undefined, studentCookie)).status, 200);
  result = await request("POST", "/api/auth/login", { email, password });
  assert.equal(result.status, 200);
  studentCookie = result.cookie;
  assert.equal((await request("GET", "/api/auth/me", undefined, studentCookie)).status, 200);

  const firstPage = await request("GET", "/api/courses?limit=5&page=1");
  assert.equal(firstPage.status, 200);
  assert.equal(firstPage.data.data.pagination.total, 12);
  assert.equal(firstPage.data.data.courses.length, 5);
  assert.equal((await request("GET", "/api/courses?limit=5&page=2")).data.data.courses.length, 5);
  assert.equal((await request("GET", "/api/courses?level=beginner&limit=50")).data.data.pagination.total, 4);
  assert.ok((await request("GET", "/api/courses?search=Microphone&limit=50")).data.data.courses.length > 0);
  const course = firstPage.data.data.courses[0];
  assert.ok((await request("GET", `/api/courses?category=${encodeURIComponent(course.category.slug)}&limit=50`)).data.data.courses.length > 0);
  assert.equal((await request("GET", `/api/courses/${course.slug}`)).status, 200);
  assert.equal((await request("GET", "/api/categories")).status, 200);

  result = await request("POST", "/api/enrollments", { courseId: course._id }, studentCookie);
  assert.equal(result.status, 201);
  const enrollmentId = result.data.data.enrollment._id;
  assert.equal((await request("POST", "/api/enrollments", { courseId: course._id }, studentCookie)).status, 409);

  const learning = await request("GET", `/api/enrollments/${enrollmentId}/learning`, undefined, studentCookie);
  assert.equal(learning.status, 200);
  assert.equal(learning.data.data.course.modules.length, 4);
  assert.ok(learning.data.data.course.modules[0].lessons[0].exercise);
  assert.ok(learning.data.data.course.practicalProject);
  assert.equal("correctAnswer" in learning.data.data.course.modules[0].questions[0], false);

  const sourceCourse = catalogue.find((item) => item.title === course.title);
  const sourceModule = sourceCourse.modules[0];
  result = await request(
    "POST",
    `/api/enrollments/${enrollmentId}/lessons/${sourceModule.lessons[0].id}/complete`,
    {},
    studentCookie
  );
  assert.equal(result.status, 200);
  assert.equal(result.data.data.enrollment.progress, 25);

  result = await request(
    "POST",
    `/api/enrollments/${enrollmentId}/assessments/${sourceModule.id}`,
    { answers: sourceModule.questions.map((question) => ({ questionId: question.id, selectedAnswer: question.correctAnswer })) },
    studentCookie
  );
  assert.equal(result.status, 200);
  assert.equal(result.data.data.score, 100);
  assert.equal((await request("PUT", `/api/enrollments/${enrollmentId}/project`, { response: "Test project response" }, studentCookie)).status, 200);
  assert.equal((await request("GET", "/api/enrollments/my", undefined, studentCookie)).data.data.enrollments.length, 1);

  assert.equal((await request("GET", "/api/admin/stats", undefined, studentCookie)).status, 403);
  assert.equal((await request("GET", "/api/admin/stats")).status, 401);
  assert.equal((await request("POST", "/api/auth/logout", undefined, studentCookie)).status, 200);
  assert.equal((await request("GET", "/api/auth/me")).status, 401);

  const adminEmail = `admin-${crypto.randomUUID()}@example.test`;
  const adminPassword = `Admin-${crypto.randomUUID()}8`;
  await User.create({ name: "Test Admin", email: adminEmail, password: adminPassword, role: "admin" });
  result = await request("POST", "/api/auth/login", { email: adminEmail, password: adminPassword });
  assert.equal(result.status, 200);
  const adminCookie = result.cookie;

  const inUseCategory = await request("DELETE", `/api/admin/categories/${course.category._id}`, undefined, adminCookie);
  assert.equal(inUseCategory.status, 409, "category deletion is blocked while courses reference it");
  let newCategory = await request("POST", "/api/admin/categories", { name: `Test Category ${crypto.randomUUID()}`, description: "Temporary integration test category" }, adminCookie);
  assert.equal(newCategory.status, 201);
  const newCategoryId = newCategory.data.data.category._id;
  newCategory = await request("PUT", `/api/admin/categories/${newCategoryId}`, { name: `Updated Test Category ${crypto.randomUUID()}`, description: "Updated test category description" }, adminCookie);
  assert.equal(newCategory.status, 200);
  assert.equal((await request("DELETE", `/api/admin/categories/${newCategoryId}`, undefined, adminCookie)).status, 200);

  const instructorEmail = `instructor-${crypto.randomUUID()}@example.test`;
  let instructor = await request("POST", "/api/admin/instructors", {
    name: "Test Instructor",
    email: instructorEmail,
    password: `Instructor-${crypto.randomUUID()}9`,
  }, adminCookie);
  assert.equal(instructor.status, 201);
  const instructorId = instructor.data.data.user._id;
  instructor = await request("PUT", `/api/admin/instructors/${instructorId}`, { name: "Updated Test Instructor" }, adminCookie);
  assert.equal(instructor.status, 200);
  assert.equal(instructor.data.data.user.name, "Updated Test Instructor");
  assert.equal((await request("PATCH", `/api/admin/users/${instructorId}/status`, { status: "inactive" }, adminCookie)).data.data.user.status, "inactive");
  assert.equal((await request("PATCH", `/api/admin/users/${instructorId}/status`, { status: "active" }, adminCookie)).data.data.user.status, "active");
  const instructors = await request("GET", "/api/admin/instructors", undefined, adminCookie);
  assert.equal(instructors.status, 200);
  assert.equal(instructors.data.data.pagination.total, baseline.instructors + 1);

  const adminCourseTitle = `Admin Test Course ${crypto.randomUUID()}`;
  let adminCourse = await request("POST", "/api/admin/courses", {
    title: adminCourseTitle,
    shortDescription: "A test course for admin catalog operations",
    description: "This course is created only to exercise admin catalog routes in a local test database.",
    category: course.category._id,
    level: "beginner",
    duration: "1 week",
    status: "draft",
  }, adminCookie);
  assert.equal(adminCourse.status, 201);
  const adminCourseId = adminCourse.data.data.course._id;
  const updatedAdminCourseTitle = `Updated ${adminCourseTitle}`;
  adminCourse = await request("PUT", `/api/admin/courses/${adminCourseId}`, {
    title: updatedAdminCourseTitle,
    shortDescription: "An updated test course for admin operations",
    description: "The updated course remains test-only and exercises the admin edit route safely.",
    category: course.category._id,
    level: "intermediate",
    duration: "2 weeks",
    status: "draft",
  }, adminCookie);
  assert.equal(adminCourse.status, 200);
  assert.equal(adminCourse.data.data.course.title, updatedAdminCourseTitle);
  const adminCourseList = await request("GET", `/api/admin/courses?search=${encodeURIComponent(updatedAdminCourseTitle)}`, undefined, adminCookie);
  assert.equal(adminCourseList.status, 200);
  assert.equal(adminCourseList.data.data.pagination.total, 1);
  assert.equal((await request("GET", `/api/courses/${adminCourse.data.data.course.slug}`)).status, 404);
  assert.equal((await request("PATCH", `/api/admin/courses/${adminCourseId}/status`, { status: "published" }, adminCookie)).status, 200);
  assert.equal((await request("GET", `/api/courses/${adminCourse.data.data.course.slug}`)).status, 200);
  assert.equal((await request("POST", "/api/enrollments", { courseId: adminCourseId }, studentCookie)).status, 201);
  assert.equal((await request("PATCH", `/api/admin/courses/${adminCourseId}/status`, { status: "draft" }, adminCookie)).status, 200);
  assert.equal((await request("GET", `/api/courses/${adminCourse.data.data.course.slug}`)).status, 404);
  const archived = await request("DELETE", `/api/admin/courses/${adminCourseId}`, undefined, adminCookie);
  assert.equal(archived.status, 200);
  assert.match(archived.data.message, /archived/);
  assert.equal((await Course.findById(adminCourseId).lean()).status, "archived");

  const studentDetails = await request("GET", `/api/admin/students/${studentId}`, undefined, adminCookie);
  assert.equal(studentDetails.status, 200);
  assert.equal(studentDetails.data.data.enrollments.length, 2);
  const studentSearch = await request("GET", `/api/admin/students?search=${encodeURIComponent(email)}`, undefined, adminCookie);
  assert.equal(studentSearch.status, 200);
  assert.equal(studentSearch.data.data.pagination.total, 1);
  const enrollmentSearch = await request("GET", `/api/admin/enrollments?search=${encodeURIComponent(email)}`, undefined, adminCookie);
  assert.equal(enrollmentSearch.status, 200);
  assert.equal(enrollmentSearch.data.data.pagination.total, 2);
  const enrollmentFilter = await request("GET", `/api/admin/enrollments?course=${adminCourseId}&student=${studentId}`, undefined, adminCookie);
  assert.equal(enrollmentFilter.status, 200);
  assert.equal(enrollmentFilter.data.data.pagination.total, 1);
  assert.equal((await request("PATCH", `/api/admin/users/${studentId}/status`, { status: "inactive" }, adminCookie)).data.data.user.status, "inactive");
  assert.equal((await request("POST", "/api/auth/login", { email, password })).status, 403);
  assert.equal((await request("PATCH", `/api/admin/users/${studentId}/status`, { status: "active" }, adminCookie)).data.data.user.status, "active");

  const stats = await request("GET", "/api/admin/stats", undefined, adminCookie);
  assert.equal(stats.status, 200);
  assert.equal(stats.data.data.stats.totalStudents, baseline.students + 1);
  assert.equal(stats.data.data.stats.totalInstructors, baseline.instructors + 1);
  assert.equal(stats.data.data.stats.totalCourses, baseline.courses + 2);
  assert.equal(stats.data.data.stats.publishedCourses, baseline.publishedCourses);
  assert.equal(stats.data.data.stats.draftCourses, baseline.draftCourses + 1);
  assert.equal(stats.data.data.stats.totalEnrollments, baseline.enrollments + 2);
  const students = await request("GET", "/api/admin/students", undefined, adminCookie);
  assert.equal(students.status, 200);
  assert.equal(students.data.data.pagination.total, baseline.students + 1);
});
