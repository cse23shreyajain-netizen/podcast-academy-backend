const User = require("../models/User");
const AppError = require("../utils/AppError");
const asyncHandler = require("../utils/asyncHandler");
const { signToken, sendTokenCookie, clearTokenCookie } = require("../utils/token");

const userResponse = (u) => ({ id: u._id, name: u.name, email: u.email, role: u.role });

exports.register = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;

  if (await User.findOne({ email })) throw new AppError("Email already registered", 409);

  // role body se kabhi nahi lete, hamesha student
  const user = await User.create({ name, email, password, role: "student" });

  sendTokenCookie(res, signToken(user));
  res.status(201).json({ success: true, data: { user: userResponse(user) } });
});

exports.login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email }).select("+password");
  if (!user || !(await user.comparePassword(password))) {
    throw new AppError("Invalid email or password", 401); // dono case mein same message
  }
  if (user.status !== "active") throw new AppError("Account is deactivated", 403);

  sendTokenCookie(res, signToken(user));
  res.json({ success: true, data: { user: userResponse(user) } });
});

exports.logout = (req, res) => {
  clearTokenCookie(res);
  res.json({ success: true, message: "Logged out" });
};

exports.me = (req, res) => {
  res.json({ success: true, data: { user: userResponse(req.user) } });
};