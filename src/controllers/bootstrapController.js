const mongoose = require("mongoose");
const User = require("../models/User");
const AppError = require("../utils/AppError");
const asyncHandler = require("../utils/asyncHandler");
const bootstrapConfig = require("../config/bootstrapAdmin");

let provisioningDisabled = false;

const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const notFound = (res) =>
  res.status(404).json({ success: false, message: "Not found" });

const hasFullUniqueEmailIndex = async () => {
  const indexes = await User.collection.indexes();
  return indexes.some(
    (index) =>
      index.unique === true &&
      index.sparse !== true &&
      !index.partialFilterExpression &&
      Object.keys(index.key).length === 1 &&
      index.key.email === 1
  );
};

exports.createBootstrapAdmin = asyncHandler(async (req, res) => {
  if (!bootstrapConfig || provisioningDisabled) {
    return notFound(res);
  }

  if (mongoose.connection.readyState !== 1) {
    throw new AppError("Provisioning is unavailable", 503);
  }

  if (
    !mongoose.connection.db ||
    User.db !== mongoose.connection ||
    User.collection.collectionName !== "users"
  ) {
    throw new AppError("Provisioning preconditions are not satisfied", 503);
  }

  const usersCollectionExists = await mongoose.connection.db
    .listCollections({ name: "users" }, { nameOnly: true })
    .hasNext();
  if (!usersCollectionExists || !(await hasFullUniqueEmailIndex())) {
    throw new AppError("Provisioning preconditions are not satisfied", 503);
  }

  const targetEmail = new RegExp(`^${escapeRegex(bootstrapConfig.email)}$`, "i");
  if (
    (await User.exists({ email: targetEmail })) ||
    (await User.exists({ role: "admin" }))
  ) {
    provisioningDisabled = true;
    return notFound(res);
  }

  try {
    await User.create({
      name: bootstrapConfig.name,
      email: bootstrapConfig.email,
      password: req.body.password,
      role: "admin",
      status: "active",
    });
  } catch (error) {
    if (error.code === 11000) {
      provisioningDisabled = true;
      throw new AppError("The target account already exists", 409);
    }
    throw error;
  }

  provisioningDisabled = true;
  res.status(201).json({ success: true, data: { created: true } });
});
