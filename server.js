require("dotenv").config();
const app = require("./src/app");
const connectDB = require("./src/config/db");

const start = async () => {
  try {
    await connectDB();
    app.listen(process.env.PORT, () =>
      console.log(`Server running on port ${process.env.PORT}`)
    );
  } catch (err) {
    console.error("Startup failed:", err.message);
    process.exit(1);
  }
};

start();