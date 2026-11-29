const assert = require("node:assert/strict");
const crypto = require("node:crypto");
const test = require("node:test");
const User = require("../models/User");
const PasswordReset = require("../models/PasswordReset");
const mailer = require("../utils/mailer");
const { register, requestPasswordReset, resetPassword } = require("./authController");

const withEnvironment = async (values, operation) => {
  const previous = {};
  for (const [key, value] of Object.entries(values)) {
    previous[key] = process.env[key];
    process.env[key] = value;
  }
  try {
    await operation();
  } finally {
    for (const key of Object.keys(values)) {
      if (previous[key] === undefined) delete process.env[key];
      else process.env[key] = previous[key];
    }
  }
};

const invoke = async (controller, req, res) => {
  let error;
  await controller(req, res, (nextError) => {
    error = nextError;
  });
  return error;
};

const response = () => ({
  statusCode: 200,
  body: null,
  cookieValue: null,
  status(code) {
    this.statusCode = code;
    return this;
  },
  cookie(name, value) {
    this.cookieValue = { name, value };
    return this;
  },
  json(body) {
    this.body = body;
    return this;
  },
});

test("registration creates the account and sends a welcome email", async (t) => {
  const user = {
    _id: "user-1",
    name: "New Student",
    email: "student@example.com",
    role: "student",
  };
  t.mock.method(User, "findOne", async () => null);
  t.mock.method(User, "create", async () => user);
  let sentTo;
  t.mock.method(mailer, "sendWelcomeEmail", async (createdUser) => {
    sentTo = createdUser.email;
  });
  const res = response();

  await withEnvironment(
    { JWT_SECRET: "test-secret-for-registration-only", JWT_EXPIRES_IN: "15m" },
    async () => {
      const error = await invoke(
        register,
        { body: { name: user.name, email: user.email, password: "student123" } },
        res
      );
      assert.equal(error, undefined);
    }
  );

  assert.equal(sentTo, user.email);
  assert.equal(res.statusCode, 201);
  assert.equal(res.body.data.welcomeEmailSent, true);
  assert.equal(res.cookieValue.name, "token");
});

test("registration succeeds when welcome email delivery fails", async (t) => {
  const user = {
    _id: "user-5",
    name: "New Student",
    email: "student@example.com",
    role: "student",
  };
  t.mock.method(User, "findOne", async () => null);
  t.mock.method(User, "create", async () => user);
  t.mock.method(mailer, "sendWelcomeEmail", async () => {
    throw new Error("SMTP failure");
  });
  const res = response();
  const originalError = console.error;
  console.error = () => {};
  try {
    await withEnvironment(
      { JWT_SECRET: "test-secret-for-registration-only", JWT_EXPIRES_IN: "15m" },
      async () => {
        const error = await invoke(
          register,
          { body: { name: user.name, email: user.email, password: "student123" } },
          res
        );
        assert.equal(error, undefined);
      }
    );
  } finally {
    console.error = originalError;
  }

  assert.equal(res.statusCode, 201);
  assert.equal(res.body.data.welcomeEmailSent, false);
  assert.equal(res.cookieValue.name, "token");
});

test("password reset request stores only a keyed code hash and emails the OTP", async (t) => {
  const user = { _id: "user-2", name: "Student", email: "student@example.com", status: "active" };
  t.mock.method(User, "findOne", () => ({
    select: async () => user,
  }));
  t.mock.method(PasswordReset, "findOne", () => ({
    select: async () => null,
  }));
  let update;
  t.mock.method(PasswordReset, "findOneAndUpdate", async (filter, changes) => {
    update = { filter, changes };
  });
  let emailedCode;
  t.mock.method(mailer, "sendPasswordResetCode", async (_recipient, code) => {
    emailedCode = code;
  });
  t.mock.method(crypto, "randomInt", () => 123456);
  const secret = "s".repeat(40);
  const res = response();

  await withEnvironment({ PASSWORD_RESET_SECRET: secret }, async () => {
    const error = await invoke(
      requestPasswordReset,
      { body: { email: user.email } },
      res
    );
    assert.equal(error, undefined);

    const expectedHash = crypto
      .createHmac("sha256", secret)
      .update(`${user._id}:${emailedCode}`)
      .digest();
    assert.equal(emailedCode, "123456");
    assert.deepEqual(update.changes.$set.otpHash, expectedHash);
    assert.notEqual(update.changes.$set.otpHash.toString(), emailedCode);
  });

  assert.equal(res.statusCode, 202);
  assert.match(res.body.data.message, /If an account exists/);
});

test("password reset request gives the same response for an unknown email", async (t) => {
  t.mock.method(User, "findOne", () => ({
    select: async () => null,
  }));
  t.mock.method(mailer, "sendPasswordResetCode", async () => {
    assert.fail("No email should be sent for an unknown account");
  });
  const res = response();

  await withEnvironment(
    { PASSWORD_RESET_SECRET: "u".repeat(40) },
    async () => {
      const error = await invoke(
        requestPasswordReset,
        { body: { email: "unknown@example.com" } },
        res
      );
      assert.equal(error, undefined);
    }
  );

  assert.equal(res.statusCode, 202);
  assert.match(res.body.data.message, /If an account exists/);
});

test("password reset changes the password and consumes the code", async (t) => {
  const user = { _id: "user-3", status: "active" };
  const secret = "r".repeat(40);
  const submittedCode = "654321";
  const otpHash = crypto
    .createHmac("sha256", secret)
    .update(`${user._id}:${submittedCode}`)
    .digest();
  let removed = false;
  const reset = {
    _id: "reset-3",
    otpHash,
    expiresAt: new Date(Date.now() + 60_000),
    attempts: 0,
  };
  const account = {
    ...user,
    save: async () => {},
  };
  t.mock.method(User, "findOne", () => ({ select: async () => user }));
  t.mock.method(PasswordReset, "findOne", () => ({
    select: async () => reset,
  }));
  t.mock.method(PasswordReset, "deleteOne", async () => {
    removed = true;
    return { deletedCount: 1 };
  });
  t.mock.method(User, "findById", () => ({ select: async () => account }));
  const res = response();

  await withEnvironment({ PASSWORD_RESET_SECRET: secret }, async () => {
    const error = await invoke(
      resetPassword,
      {
        body: {
          email: "student@example.com",
          code: submittedCode,
          newPassword: "updated123",
        },
      },
      res
    );
    assert.equal(error, undefined);
  });

  assert.equal(account.password, "updated123");
  assert.equal(removed, true);
  assert.equal(res.body.success, true);
  assert.match(res.body.data.message, /Password reset successfully/);
});

test("incorrect reset codes consume an attempt without changing the password", async (t) => {
  const user = { _id: "user-4" };
  const secret = "t".repeat(40);
  const reset = {
    _id: "reset-4",
    otpHash: Buffer.alloc(32, 1),
    expiresAt: new Date(Date.now() + 60_000),
    attempts: 0,
  };
  t.mock.method(User, "findOne", () => ({ select: async () => user }));
  t.mock.method(PasswordReset, "findOne", () => ({
    select: async () => reset,
  }));
  t.mock.method(PasswordReset, "findOneAndUpdate", () => ({
    select: async () => {
      reset.attempts = 1;
      return reset;
    },
  }));
  t.mock.method(PasswordReset, "deleteOne", async () => {
    assert.fail("Code should not be deleted before the attempt limit");
  });
  const res = response();

  await withEnvironment({ PASSWORD_RESET_SECRET: secret }, async () => {
    const error = await invoke(
      resetPassword,
      {
        body: { email: "student@example.com", code: "000000", newPassword: "updated123" },
      },
      res
    );
    assert.equal(error.statusCode, 400);
    assert.match(error.message, /invalid or expired/);
  });

  assert.equal(reset.attempts, 1);
});
