require("dotenv").config();
const mongoose = require("mongoose");
const User = require("../models/User");
const Category = require("../models/Category");
const assertLocalMongoUri = require("../utils/assertLocalMongoUri");

const categories = [
  "Studio Microphone Technique",
  "Audio Leveling",
  "Narrative Storytelling",
  "Distribution Setups",
];

const run = async () => {
  const { ADMIN_NAME, ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;
  if (!ADMIN_EMAIL || !ADMIN_PASSWORD) {
    throw new Error("ADMIN_EMAIL / ADMIN_PASSWORD missing in .env");
  }

  assertLocalMongoUri(process.env.MONGO_URI);
  await mongoose.connect(process.env.MONGO_URI);

  for (const name of categories) {
    if (!(await Category.findOne({ name }))) await Category.create({ name });
  }

  const admin = await User.findOne({ email: ADMIN_EMAIL }).select("+password");
  if (!admin) {
    await User.create({ name: ADMIN_NAME || "Admin", email: ADMIN_EMAIL, password: ADMIN_PASSWORD, role: "admin" });
    console.log("Admin created");
  } else if (admin.role !== "admin") {
    throw new Error("ADMIN_EMAIL belongs to an account that is not an admin");
  } else if (!(await admin.comparePassword(ADMIN_PASSWORD))) {
    admin.password = ADMIN_PASSWORD;
    await admin.save();
    console.log("Admin password synchronized");
  } else {
    console.log("Admin already exists");
  }

  console.log("Seed done");
  await mongoose.disconnect();
};

run().catch((e) => { console.error(e.message); process.exit(1); });