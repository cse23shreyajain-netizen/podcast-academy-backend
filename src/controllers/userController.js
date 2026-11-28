const mongoose = require("mongoose");
const User = require("../models/User");
const Enrollment = require("../models/Enrollment");
const AppError = require("../utils/AppError");
const asyncHandler = require("../utils/asyncHandler");
const { clearTokenCookie } = require("../utils/token");

exports.updateProfile = asyncHandler(async (req, res) => {
  req.user.name = req.body.name;
  await req.user.save();
  res.json({
    success: true,
    data: { user: { id: req.user._id, name: req.user.name, email: req.user.email, role: req.user.role } },
  });
});

exports.changePassword = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id).select("+password");
  if (!(await user.comparePassword(req.body.currentPassword))) {
    throw new AppError("Current password is incorrect", 400);
  }
  user.password = req.body.newPassword; // pre-save hook hash karega
  await user.save();
  res.json({ success: true, message: "Password updated" });
});

exports.deleteAccount = asyncHandler(async (req, res) => {
  if (req.body.confirmation !== "DELETE") {
    throw new AppError("Type DELETE to confirm account deletion", 400);
  }

  const session = await mongoose.startSession();
  try {
    await session.withTransaction(async () => {
      const user = await User.findById(req.user._id).select("+password").session(session);
      if (!user || user.status !== "active") {
        throw new AppError("Account is unavailable", 401);
      }
      if (!(await user.comparePassword(req.body.currentPassword))) {
        throw new AppError("Current password is incorrect", 400);
      }
      if (user.role === "admin") {
        throw new AppError("Admin accounts cannot be deleted through self-service", 403);
      }

      await Enrollment.deleteMany({ student: user._id }).session(session);
      const result = await User.deleteOne({ _id: user._id }).session(session);
      if (result.deletedCount !== 1) {
        throw new AppError("Account could not be deleted", 409);
      }
    });
  } catch (error) {
    if (error.code === 20 || /Transaction numbers are only allowed/.test(error.message)) {
      throw new AppError("Account deletion requires a transaction-capable MongoDB deployment", 503);
    }
    throw error;
  } finally {
    await session.endSession();
  }

  clearTokenCookie(res);
  res.json({ success: true, message: "Account and associated learning data deleted" });
});