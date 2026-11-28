const mongoose = require("mongoose");
const readline = require("node:readline");
const { StringDecoder } = require("node:string_decoder");
const User = require("../models/User");

const abort = (message) => {
  const error = new Error(message);
  error.safeToDisplay = true;
  return error;
};

const requireInteractiveTerminal = () => {
  const { stdin, stdout } = process;
  if (!stdin.isTTY || !stdout.isTTY || typeof stdin.setRawMode !== "function") {
    throw abort("A secure interactive terminal is required; no database connection was made.");
  }
};

const askLine = (prompt) =>
  new Promise((resolve, reject) => {
    const terminal = readline.createInterface({
      input: process.stdin,
      output: process.stdout,
    });
    let settled = false;

    terminal.question(prompt, (answer) => {
      if (settled) return;
      settled = true;
      terminal.close();
      resolve(answer.trim());
    });

    terminal.once("SIGINT", () => {
      if (settled) return;
      settled = true;
      terminal.close();
      reject(abort("Bootstrap cancelled; no database connection was made."));
    });

    terminal.once("close", () => {
      if (settled) return;
      settled = true;
      reject(abort("Input closed; bootstrap cancelled before database connection."));
    });
  });

const askHidden = (prompt) =>
  new Promise((resolve, reject) => {
    const input = process.stdin;
    const wasRaw = input.isRaw;
    const decoder = new StringDecoder("utf8");
    let value = "";
    let finished = false;

    const finish = (error) => {
      if (finished) return;
      finished = true;
      input.removeListener("data", onData);
      input.removeListener("end", onEnd);
      input.setRawMode(Boolean(wasRaw));
      input.pause();
      process.stdout.write("\n");
      if (error) reject(error);
      else resolve(value);
    };

    const onEnd = () => {
      finish(abort("Input closed; bootstrap cancelled before database connection."));
    };

    const onData = (chunk) => {
      for (const character of decoder.write(chunk)) {
        if (character === "\u0003" || character === "\u0004") {
          finish(abort("Bootstrap cancelled; no database connection was made."));
          return;
        }
        if (character === "\r" || character === "\n") {
          finish();
          return;
        }
        if (character === "\b" || character === "\u007f") {
          value = Array.from(value).slice(0, -1).join("");
          continue;
        }
        if (character.charCodeAt(0) >= 0x20) value += character;
      }
    };

    input.setRawMode(true);
    input.resume();
    input.on("data", onData);
    input.once("end", onEnd);
    process.stdout.write(prompt);
  });

const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const databaseFromUri = (uri) => {
  let parsed;
  try {
    parsed = new URL(uri);
  } catch {
    throw abort("MONGO_URI is missing or invalid; no database connection was made.");
  }

  if (
    parsed.protocol !== "mongodb+srv:" ||
    !parsed.hostname.toLowerCase().endsWith(".mongodb.net")
  ) {
    throw abort("MONGO_URI must point to a MongoDB Atlas SRV host; no database connection was made.");
  }

  const database = decodeURIComponent(parsed.pathname.replace(/^\/+|\/+$/g, "")) || "test";
  return { hostname: parsed.hostname, database };
};

const validateAdminInput = ({ name, email, password, confirmationPassword }) => {
  if (name.length < 2 || name.length > 60) {
    throw abort("Name must be between 2 and 60 characters; no database connection was made.");
  }
  if (!/^\S+@\S+\.\S+$/.test(email)) {
    throw abort("A valid email is required; no database connection was made.");
  }
  if (
    password.length < 8 ||
    Buffer.byteLength(password, "utf8") > 72 ||
    !/[A-Za-z]/.test(password) ||
    !/\d/.test(password)
  ) {
    throw abort("Password must be at least 8 characters, contain a letter and a number, and use no more than 72 UTF-8 bytes; no database connection was made.");
  }
  if (password !== confirmationPassword) {
    throw abort("Passwords did not match; no database connection was made.");
  }
};

const run = async () => {
  requireInteractiveTerminal();

  const uri = process.env.MONGO_URI;
  if (!uri) throw abort("MONGO_URI is not configured; no database connection was made.");
  const { hostname, database } = databaseFromUri(uri);

  console.log(`Atlas host: ${hostname}`);
  console.log(`Database selected by MONGO_URI: ${database}`);
  const typedDatabase = await askLine("Type that database name to continue: ");
  if (typedDatabase !== database) {
    throw abort("Database confirmation did not match; no database connection was made.");
  }

  const name = await askLine("Admin name: ");
  const email = (await askLine("Admin email: ")).toLowerCase();
  if (!/^\S+@\S+\.\S+$/.test(email)) {
    throw abort("A valid email is required; no database connection was made.");
  }

  const confirmationPhrase = `CREATE ${email} IN ${database} ON ${hostname}`;
  console.log(`\nTo authorize this one-time account creation, type exactly:\n${confirmationPhrase}`);
  const confirmation = await askLine("> ");
  if (confirmation !== confirmationPhrase) {
    throw abort("Confirmation did not match; no database connection was made.");
  }

  let password = "";
  let confirmationPassword = "";
  let createAttempted = false;

  try {
    password = await askHidden("New admin password (input hidden): ");
    confirmationPassword = await askHidden("Confirm admin password (input hidden): ");
    validateAdminInput({ name, email, password, confirmationPassword });

    mongoose.set("autoIndex", false);
    mongoose.set("autoCreate", false);
    await mongoose.connect(uri);

    if (mongoose.connection.name !== database) {
      throw abort("Connected database did not match the confirmed database; no account was created.");
    }

    const usersCollection = User.collection.collectionName;
    const collectionExists = await mongoose.connection.db
      .listCollections({ name: usersCollection }, { nameOnly: true })
      .hasNext();
    if (!collectionExists) {
      throw abort("The existing users collection was not found; refusing to create a database or collection.");
    }

    const indexes = await User.collection.indexes();
    const hasUniqueEmailIndex = indexes.some(
      (index) =>
        index.unique === true &&
        index.sparse !== true &&
        !index.partialFilterExpression &&
        Object.keys(index.key).length === 1 &&
        index.key.email === 1
    );
    if (!hasUniqueEmailIndex) {
      throw abort("The users collection has no unique email index; refusing to create an account.");
    }

    const existingUser = await User.findOne({
      email: new RegExp(`^${escapeRegex(email)}$`, "i"),
    }).select("_id");
    if (existingUser) {
      throw abort("A user with that email already exists; no account was changed.");
    }

    createAttempted = true;
    const admin = await User.create({
      name,
      email,
      password,
      role: "admin",
      status: "active",
    });
    password = "";
    confirmationPassword = "";

    console.log("Admin account created successfully.");
    console.log(`Database: ${database}`);
    console.log(`User ID: ${admin.id}`);
  } catch (error) {
    if (error.code === 11000) {
      throw abort("A user with that email already exists; no account was changed.");
    }
    if (error.safeToDisplay) throw error;
    if (createAttempted) {
      throw abort("The write could not be confirmed. Check the target users collection before retrying.");
    }
    throw abort("Bootstrap failed before account creation; sensitive error details were suppressed.");
  } finally {
    password = "";
    confirmationPassword = "";
    if (mongoose.connection.readyState !== 0) {
      try {
        await mongoose.disconnect();
      } catch {
        console.error("Database disconnect failed; sensitive error details were suppressed.");
        process.exitCode = 1;
      }
    }
  }
};

if (require.main === module) {
  run().catch((error) => {
    console.error(
      error.safeToDisplay
        ? error.message
        : "Bootstrap failed; sensitive error details were suppressed."
    );
    process.exitCode = 1;
  });
}
