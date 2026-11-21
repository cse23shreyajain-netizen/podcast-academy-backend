const jwt = require("jsonwebtoken");

const signToken = (user) =>
  jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN,
  });

const cookieOptions = {
  httpOnly: true, // JS se cookie read nahi hoti (XSS safe)
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax",
  maxAge: 7 * 24 * 60 * 60 * 1000,
};

const sendTokenCookie = (res, token) => res.cookie("token", token, cookieOptions);
const clearTokenCookie = (res) => res.clearCookie("token", { ...cookieOptions, maxAge: 0 });

module.exports = { signToken, sendTokenCookie, clearTokenCookie };