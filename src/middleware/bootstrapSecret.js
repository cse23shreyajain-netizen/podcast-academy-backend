const crypto = require("node:crypto");
const bootstrapConfig = require("../config/bootstrapAdmin");

module.exports = (req, res, next) => {
  if (!bootstrapConfig) {
    return res.status(404).json({ success: false, message: "Not found" });
  }

  const authorization = req.get("authorization") || "";
  const match = /^Bearer ([A-Za-z0-9_-]{43})$/.exec(authorization);
  const suppliedSecret = match ? match[1] : "";
  const expectedDigest = crypto
    .createHash("sha256")
    .update(bootstrapConfig.secret, "utf8")
    .digest();
  const suppliedDigest = crypto
    .createHash("sha256")
    .update(suppliedSecret, "utf8")
    .digest();

  const matches = crypto.timingSafeEqual(suppliedDigest, expectedDigest);
  if (!match || !matches) {
    return res.status(401).json({ success: false, message: "Unauthorized" });
  }

  next();
};
