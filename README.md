# Backend setup

Copy `.env.example` to `.env` for local development and keep `.env` private. The backend, database connection, and seed scripts use `MONGO_URI` as the single MongoDB environment-variable name; do not configure `MONGODB_URI` instead.

The local example points to `mongodb://127.0.0.1:27017/podcast-academy`. The course seeder is restricted to a local MongoDB host, requires the four categories to exist, inserts missing catalog courses, and skips existing titles without changing their content or student progress. A slug conflict stops the seeder rather than overwriting a course.

The hosted backend also reads `MONGO_URI`. Do not change the Render setting as part of local development.
