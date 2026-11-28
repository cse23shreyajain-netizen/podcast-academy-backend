const assert = require("node:assert/strict");
const test = require("node:test");
const { sendTokenCookie, clearTokenCookie } = require("./token");

const captureCookieCalls = () => {
  const calls = {};
  const response = {
    cookie: (...args) => {
      calls.set = args;
      return response;
    },
    clearCookie: (...args) => {
      calls.clear = args;
      return response;
    },
  };

  return { calls, response };
};

const restoreEnvironment = (name, value) => {
  if (value === undefined) delete process.env[name];
  else process.env[name] = value;
};

test("production auth cookies are cross-site compatible and clear with matching attributes", () => {
  const previousNodeEnv = process.env.NODE_ENV;
  process.env.NODE_ENV = "production";

  try {
    const { calls, response } = captureCookieCalls();
    sendTokenCookie(response, "test-token");
    clearTokenCookie(response);

    assert.deepEqual(calls.set, [
      "token",
      "test-token",
      {
        httpOnly: true,
        secure: true,
        sameSite: "none",
        path: "/",
        maxAge: 7 * 24 * 60 * 60 * 1000,
      },
    ]);
    assert.deepEqual(calls.clear, [
      "token",
      {
        httpOnly: true,
        secure: true,
        sameSite: "none",
        path: "/",
      },
    ]);
  } finally {
    restoreEnvironment("NODE_ENV", previousNodeEnv);
  }
});

test("local auth cookies remain usable without HTTPS", () => {
  const previousNodeEnv = process.env.NODE_ENV;
  process.env.NODE_ENV = "development";

  try {
    const { calls, response } = captureCookieCalls();
    sendTokenCookie(response, "test-token");
    clearTokenCookie(response);

    assert.equal(calls.set[2].secure, false);
    assert.equal(calls.set[2].sameSite, "lax");
    assert.equal(calls.clear[1].secure, false);
    assert.equal(calls.clear[1].sameSite, "lax");
    assert.equal(calls.set[2].path, calls.clear[1].path);
  } finally {
    restoreEnvironment("NODE_ENV", previousNodeEnv);
  }
});
