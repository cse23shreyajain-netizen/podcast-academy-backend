const mongoose = require("mongoose");

const passwordResetSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },
    otpHash: { type: Buffer, required: true, select: false },
    expiresAt: { type: Date, required: true, select: false, index: { expires: 0 } },
    requestedAt: { type: Date, required: true, select: false },
    attempts: { type: Number, required: true, default: 0, select: false },
  },
  { timestamps: true }
);

module.exports = mongoose.model("PasswordReset", passwordResetSchema);
