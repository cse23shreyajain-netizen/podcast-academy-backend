const crypto = require("node:crypto");
const User = require("../models/User");
const PasswordReset = require("../models/PasswordReset");
const AppError = require("../utils/AppError");
const asyncHandler = require("../utils/asyncHandler");
const { signToken, sendTokenCookie, clearTokenCookie } = require("../utils/token");
const mailer = require("../utils/mailer");

const userResponse = (u) => ({ id: u._id, name: u.name, email: u.email, role: u.role });
const resetMessage = "If an account exists for that email, a password reset code will be sent.";
const invalidResetMessage = "The reset code is invalid or expired.";
const resetLifetimeMs = 10 * 60 * 1000;
const resetCooldownMs = 60 * 1000;
const maxResetAttempts = 5;

const resetSecret = () => {
  const secret = process.env.PASSWORD_RESET_SECRET;
  if (!secret || Buffer.byteLength(secret, "utf8") < 32) {
    throw new AppError("Password reset is temporarily unavailable", 503);
  }
  return secret;
};

const resetCodeHash = (userId, code) => {
  const secret = resetSecret();
  return crypto
    .createHmac("sha256", secret)
    .update(`${userId}:${code}`)
    .digest();
};

const equalHash = (left, right) =>
  Buffer.isBuffer(left) &&
  Buffer.isBuffer(right) &&
  left.length === right.length &&
  crypto.timingSafeEqual(left, right);

exports.register = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;

  if (await User.findOne({ email })) throw new AppError("Email already registered", 409);

  // role body se kabhi nahi lete, hamesha student
  const user = await User.create({ name, email, password, role: "student" });
  let welcomeEmailSent = true;
  try {
    await mailer.sendWelcomeEmail(user);
  } catch {
    welcomeEmailSent = false;
    console.error("Welcome email delivery failed.");
  }

  sendTokenCookie(res, signToken(user));
  res.status(201).json({
    success: true,
    data: { user: userResponse(user), welcomeEmailSent },
  });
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

exports.requestPasswordReset = asyncHandler(async (req, res) => {
  const { email } = req.body;
  resetSecret();
  const user = await User.findOne({ email }).select("_id name email");
  if (!user || user.status !== "active") {
    return res.status(202).json({ success: true, data: { message: resetMessage } });
  }

  const now = new Date();
  const existingReset = await PasswordReset.findOne({ userId: user._id }).select(
    "+otpHash +expiresAt +requestedAt +attempts"
  );
  if (existingReset && now - existingReset.requestedAt < resetCooldownMs) {
    return res.status(202).json({ success: true, data: { message: resetMessage } });
  }

  const code = crypto.randomInt(0, 1_000_000).toString().padStart(6, "0");
  const otpHash = resetCodeHash(user._id.toString(), code);
  await PasswordReset.findOneAndUpdate(
    { userId: user._id },
    {
      $set: {
        otpHash,
        expiresAt: new Date(now.getTime() + resetLifetimeMs),
        requestedAt: now,
        attempts: 0,
      },
    },
    { upsert: true, new: true, runValidators: true, setDefaultsOnInsert: true }
  );

  try {
    await mailer.sendPasswordResetCode(user, code);
  } catch {
    await PasswordReset.deleteOne({ userId: user._id, otpHash });
    console.error("Password reset email delivery failed.");
  }

  return res.status(202).json({ success: true, data: { message: resetMessage } });
});

exports.resetPassword = asyncHandler(async (req, res) => {
  const { email, code, newPassword } = req.body;
  const user = await User.findOne({ email }).select("_id");
  if (!user) throw new AppError(invalidResetMessage, 400);

  const reset = await PasswordReset.findOne({ userId: user._id }).select(
    "+otpHash +expiresAt +attempts"
  );
  if (!reset || reset.expiresAt <= new Date() || reset.attempts >= maxResetAttempts) {
    if (reset) await PasswordReset.deleteOne({ _id: reset._id });
    throw new AppError(invalidResetMessage, 400);
  }

  const submittedHash = resetCodeHash(user._id.toString(), code);
  if (!equalHash(reset.otpHash, submittedHash)) {
    const updatedReset = await PasswordReset.findOneAndUpdate(
      {
        _id: reset._id,
        otpHash: reset.otpHash,
        attempts: reset.attempts,
        expiresAt: { $gt: new Date() },
      },
      { $inc: { attempts: 1 } },
      { new: true }
    ).select("+attempts");
    if (!updatedReset) throw new AppError(invalidResetMessage, 400);
    if (updatedReset.attempts >= maxResetAttempts) {
      await PasswordReset.deleteOne({
        _id: updatedReset._id,
        attempts: { $gte: maxResetAttempts },
      });
    }
    throw new AppError(invalidResetMessage, 400);
  }

  const consumed = await PasswordReset.deleteOne({
    _id: reset._id,
    otpHash: reset.otpHash,
  });
  if (consumed.deletedCount !== 1) throw new AppError(invalidResetMessage, 400);

  const account = await User.findById(user._id).select("+password");
  if (!account || account.status !== "active") {
    throw new AppError(invalidResetMessage, 400);
  }

  account.password = newPassword;
  await account.save();
  res.json({
    success: true,
    data: { message: "Password reset successfully. You can now log in." },
  });
});

exports.me = (req, res) => {
  res.json({ success: true, data: { user: userResponse(req.user) } });
};