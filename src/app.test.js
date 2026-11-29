const assert = require("node:assert/strict");
const test = require("node:test");

const origin = "https://podcast-academy-ebon.vercel.app";
const previousClientUrl = process.env.CLIENT_URL;
process.env.CLIENT_URL = origin;
const app = require("./app");
if (previousClientUrl === undefined) delete process.env.CLIENT_URL;
else process.env.CLIENT_URL = previousClientUrl;

test("CORS permits the configured Vercel origin with credentials", async (t) => {
  const server = app.listen(0, "127.0.0.1");
  t.after(() => new Promise((resolve, reject) => {
    server.close((error) => (error ? reject(error) : resolve()));
  }));

  if (!server.listening) {
    await new Promise((resolve, reject) => {
      server.once("listening", resolve);
      server.once("error", reject);
    });
  }

  const { port } = server.address();
  const response = await fetch(`http://127.0.0.1:${port}/api/auth/login`, {
    method: "OPTIONS",
    headers: {
      Origin: origin,
      "Access-Control-Request-Method": "POST",
    },
  });

  assert.equal(response.status, 204);
  assert.equal(response.headers.get("access-control-allow-origin"), origin);
  assert.equal(response.headers.get("access-control-allow-credentials"), "true");

  const invalidResetRequest = await fetch(`http://127.0.0.1:${port}/api/auth/forgot-password`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email: "not-an-email" }),
  });
  assert.equal(invalidResetRequest.status, 400);

  const invalidReset = await fetch(`http://127.0.0.1:${port}/api/auth/reset-password`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      email: "student@example.com",
      code: "123",
      newPassword: "updated123",
    }),
  });
  assert.equal(invalidReset.status, 400);
});
