const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const cookieParser = require("cookie-parser");
const morgan = require("morgan");
const { notFound, errorHandler } = require("./middleware/errorHandler");
const bootstrapConfig = require("./config/bootstrapAdmin");

const app = express();

app.set("trust proxy", 1);
app.use(helmet());
app.use(cors({ origin: process.env.CLIENT_URL, credentials: true }));
if (process.env.NODE_ENV === "development") {
  app.use(
    morgan("dev", {
      skip: (req) =>
        req.path === "/api/bootstrap" ||
        req.path.startsWith("/api/bootstrap/"),
    })
  );
}

if (bootstrapConfig) {
  app.use("/api/bootstrap/admin", require("./routes/bootstrapRoutes"));
}

app.use(express.json({ limit: "10kb" }));
app.use(cookieParser());

app.get("/api/health", (req, res) => {
  res.json({ success: true, message: "API is running" });
});
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/categories", require("./routes/categoryRoutes"));
app.use("/api/courses", require("./routes/courseRoutes"));
app.use("/api/contact", require("./routes/contactRoutes"));
app.use("/api/admin", require("./routes/adminRoutes"));
app.use("/api/enrollments", require("./routes/enrollmentRoutes"));
app.use("/api/users", require("./routes/userRoutes"));

app.use(notFound);
app.use(errorHandler);

module.exports = app;