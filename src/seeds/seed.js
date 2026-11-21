require("dotenv").config();
const mongoose = require("mongoose");
const User = require("../models/User");
const Category = require("../models/Category");

const categories = [
  "Studio Microphone Technique",
  "Audio Leveling",
  "Narrative Storytelling",
  "Distribution Setups",
];

const run = async () => {
  await mongoose.connect(process.env.MONGO_URI);

  for (const name of categories) {
    if (!(await Category.findOne({ name }))) await Category.create({ name });
  }

  const { ADMIN_NAME, ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;
  if (!ADMIN_EMAIL || !ADMIN_PASSWORD) throw new Error("ADMIN_EMAIL / ADMIN_PASSWORD missing in .env");

  if (!(await User.findOne({ email: ADMIN_EMAIL }))) {
    await User.create({ name: ADMIN_NAME || "Admin", email: ADMIN_EMAIL, password: ADMIN_PASSWORD, role: "admin" });
    console.log("Admin created");
  } else {
    console.log("Admin already exists");
  }

  console.log("Seed done");
  await mongoose.disconnect();
};

run().catch((e) => { console.error(e.message); process.exit(1); });