const nodemailer = require("nodemailer");

const createTransporter = () => {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS } = process.env;
  const port = Number(SMTP_PORT);
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS || !Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error("SMTP configuration is incomplete");
  }

  return nodemailer.createTransport({
    host: SMTP_HOST,
    port,
    secure: port === 465,
    requireTLS: port !== 465,
    connectionTimeout: 5_000,
    greetingTimeout: 5_000,
    socketTimeout: 10_000,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });
};

const requiredSender = () => {
  const sender = process.env.SMTP_FROM;
  if (!sender) throw new Error("SMTP_FROM is not configured");
  return sender;
};

exports.sendWelcomeEmail = async (user) => {
  const transporter = createTransporter();
  await transporter.sendMail({
    from: requiredSender(),
    to: user.email,
    subject: "Welcome to Podcast Production & Audio Engineering Academy",
    text: `Hello ${user.name},\n\nYour Podcast Academy account has been created successfully. You can now log in and start learning.\n\nPodcast Production & Audio Engineering Academy`,
  });
};

exports.sendPasswordResetCode = async (user, code) => {
  const transporter = createTransporter();
  await transporter.sendMail({
    from: requiredSender(),
    to: user.email,
    subject: "Your Podcast Academy password reset code",
    text: `Hello ${user.name},\n\nYour password reset code is ${code}. It expires in 10 minutes. If you did not request a password reset, you can ignore this email.\n\nPodcast Production & Audio Engineering Academy`,
  });
};
