# Backend setup

Copy `.env.example` to `.env` for local development and keep `.env` private. The backend, database connection, and seed scripts use `MONGO_URI` as the single MongoDB environment-variable name; do not configure `MONGODB_URI` instead.

The local example points to `mongodb://127.0.0.1:27017/podcast-academy`. The course seeder is restricted to a local MongoDB host, requires the four categories to exist, inserts missing catalog courses, and skips existing titles without changing their content or student progress. A slug conflict stops the seeder rather than overwriting a course.

The hosted backend also reads `MONGO_URI`. Do not change the Render setting as part of local development.

## Email configuration

The backend sends welcome and password-reset emails over authenticated SMTP. Configure `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, and `SMTP_FROM` in the backend environment (use the SMTP credentials and verified sender address from your email provider). Port 465 uses implicit TLS; other configured ports require STARTTLS.

Password reset also requires a private `PASSWORD_RESET_SECRET` with at least 32 bytes of entropy. Generate one locally with `node -e "console.log(require('node:crypto').randomBytes(48).toString('base64url'))"` and set it as a backend environment variable. Do not commit generated secrets or place them in frontend environment variables. Copy the variable names, not values, from `.env.example` to your local `.env` and Render configuration.

The reset code expires after 10 minutes, can be attempted at most five times, and a new code can be requested once per minute. Configure email variables before deploying these features; without working SMTP credentials, registration still succeeds but reports that the welcome email could not be delivered.
