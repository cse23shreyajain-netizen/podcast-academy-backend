const ContactEnquiry = require("../models/ContactEnquiry");
const asyncHandler = require("../utils/asyncHandler");

exports.submitEnquiry = asyncHandler(async (req, res) => {
  const { name, email, subject, message } = req.body;
  await ContactEnquiry.create({ name, email, subject, message });
  res.status(201).json({ success: true, message: "Thank you! We will get back to you soon." });
});