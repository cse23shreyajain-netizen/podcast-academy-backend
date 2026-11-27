const secret = process.env.ADMIN_BOOTSTRAP_SECRET || "";
const email = (process.env.ADMIN_BOOTSTRAP_EMAIL || "").trim().toLowerCase();
const name = (process.env.ADMIN_BOOTSTRAP_NAME || "").trim();

const isValidSecret = (() => {
  if (!/^[A-Za-z0-9_-]{43}$/.test(secret)) return false;
  const decoded = Buffer.from(secret, "base64url");
  return decoded.length === 32 && decoded.toString("base64url") === secret;
})();
const isValidEmail =
  email.length <= 254 &&
  /^(?=.{1,64}@)[A-Za-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[A-Za-z0-9!#$%&'*+/=?^_`{|}~-]+)*@[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?(?:\.[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?)+$/.test(
    email
  );
const isValidName =
  name.length >= 2 &&
  name.length <= 60 &&
  !/[\u0000-\u001f\u007f]/.test(name);

module.exports =
  isValidSecret && isValidEmail && isValidName
    ? Object.freeze({ secret, email, name })
    : null;
