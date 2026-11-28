const assert = require("node:assert/strict");
const test = require("node:test");
const mongoose = require("mongoose");
const Enrollment = require("../models/Enrollment");
const User = require("../models/User");
const { deleteAccount } = require("./userController");

const setupDeletionMocks = (t, { user }) => {
  const calls = { enrollmentDelete: 0, userDelete: 0, cookieClear: 0, response: null };
  const session = {
    withTransaction: async (operation) => operation(),
    endSession: async () => {},
  };
  const userQuery = {
    select() {
      return this;
    },
    session: async () => user,
  };

  t.mock.method(mongoose, "startSession", async () => session);
  t.mock.method(User, "findById", () => userQuery);
  t.mock.method(Enrollment, "deleteMany", () => ({
    session: async () => {
      calls.enrollmentDelete += 1;
      return { deletedCount: 2 };
    },
  }));
  t.mock.method(User, "deleteOne", () => ({
    session: async () => {
      calls.userDelete += 1;
      return { deletedCount: 1 };
    },
  }));

  const res = {
    clearCookie() {
      calls.cookieClear += 1;
      return this;
    },
    json(response) {
      calls.response = response;
      return this;
    },
  };

  return { calls, res };
};

const request = (user, body = { currentPassword: "correct-password", confirmation: "DELETE" }) => ({
  user: { _id: user._id },
  body,
});

const invoke = async (req, res) => {
  let error;
  await deleteAccount(req, res, (nextError) => {
    error = nextError;
  });
  return error;
};

test("self-deletion removes learning records and clears the auth cookie", async (t) => {
  const user = {
    _id: "student-id",
    role: "student",
    status: "active",
    comparePassword: async (password) => password === "correct-password",
  };
  const { calls, res } = setupDeletionMocks(t, { user });

  const error = await invoke(request(user), res);

  assert.equal(error, undefined);
  assert.equal(calls.enrollmentDelete, 1);
  assert.equal(calls.userDelete, 1);
  assert.equal(calls.cookieClear, 1);
  assert.deepEqual(calls.response, {
    success: true,
    message: "Account and associated learning data deleted",
  });
});

test("self-deletion rejects an incorrect current password without deleting data", async (t) => {
  const user = {
    _id: "student-id",
    role: "student",
    status: "active",
    comparePassword: async () => false,
  };
  const { calls, res } = setupDeletionMocks(t, { user });

  const error = await invoke(request(user), res);

  assert.equal(error.statusCode, 400);
  assert.equal(calls.enrollmentDelete, 0);
  assert.equal(calls.userDelete, 0);
  assert.equal(calls.cookieClear, 0);
});

test("self-deletion cannot remove an admin account", async (t) => {
  const user = {
    _id: "admin-id",
    role: "admin",
    status: "active",
    comparePassword: async () => true,
  };
  const { calls, res } = setupDeletionMocks(t, { user });

  const error = await invoke(request(user), res);

  assert.equal(error.statusCode, 403);
  assert.equal(calls.enrollmentDelete, 0);
  assert.equal(calls.userDelete, 0);
  assert.equal(calls.cookieClear, 0);
});
