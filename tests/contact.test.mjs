import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { createRequire } from "node:module";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

const routeFile = new URL("../.next/server/app/api/contact/route.js", import.meta.url);
assert.ok(existsSync(routeFile), "Run npm run build before npm run test:contact.");
const require = createRequire(import.meta.url);
const { POST } = require(fileURLToPath(routeFile)).routeModule.userland;

const windowMs = 10 * 60 * 1000;
const testConfig = {
  RESEND_API_KEY: "synthetic-test-key",
  CONTACT_FROM_EMAIL: "onboarding@resend.dev",
  CONTACT_TO_EMAIL: "owner@example.invalid",
  RESEND_DEBUG: "false",
  VERCEL: "1",
};
const inquiry = {
  name: "<b>Visitor</b>",
  email: "visitor@example.invalid",
  subject: "Portfolio & projects",
  message: "Hello <script>literal text</script> & goodbye.\nSecond line.",
};
const requestId = "2d288faf-8a86-43bd-a3ca-ac7579a3746d";
let clock = Date.now();

function submit({ payload = inquiry, body = JSON.stringify(payload), ip = "192.0.2.1", headers } = {}) {
  return POST(new Request("https://portfolio.example.invalid/api/contact", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Vercel-Forwarded-For": ip,
      "Idempotency-Key": requestId,
      ...headers,
    },
    body,
  }));
}

function contactTest(name, run, transport = () => Response.json({ id: "message-id" })) {
  test(name, async (t) => {
    const previous = Object.fromEntries(Object.keys(testConfig).map((key) => [key, process.env[key]]));
    Object.assign(process.env, testConfig);
    t.after(() => {
      for (const [key, value] of Object.entries(previous)) {
        if (value === undefined) delete process.env[key];
        else process.env[key] = value;
      }
    });
    clock += 2 * windowMs;
    t.mock.method(Date, "now", () => clock);
    const fetch = t.mock.method(globalThis, "fetch", transport);
    await run(t, fetch);
  });
}

contactTest("sends plain text with a validated reply-to and retry key", async (_t, fetch) => {
  const response = await submit();
  assert.equal(response.status, 200);
  assert.equal(response.headers.get("cache-control"), "no-store");
  assert.equal((await response.json()).status, "sent");
  assert.equal(fetch.mock.callCount(), 1);
  const [url, options] = fetch.mock.calls[0].arguments;
  assert.equal(url, "https://api.resend.com/emails");
  assert.equal(options.method, "POST");
  assert.equal(options.headers.get("idempotency-key"), `portfolio-contact/${requestId}`);
  assert.deepEqual(JSON.parse(options.body), {
    from: testConfig.CONTACT_FROM_EMAIL,
    to: [testConfig.CONTACT_TO_EMAIL],
    reply_to: inquiry.email,
    subject: `Portfolio inquiry · ${inquiry.subject}`,
    text: `Name: ${inquiry.name}\nEmail: ${inquiry.email}\n\n${inquiry.message}`,
  });
});

contactTest("keeps validation and existing abuse checks ahead of delivery", async (_t, fetch) => {
  assert.equal((await submit({ headers: { "Sec-Fetch-Site": "cross-site" } })).status, 403);
  assert.equal((await submit({ headers: { "Content-Type": "text/plain" } })).status, 415);
  assert.equal((await submit({ body: "x".repeat(24_001) })).status, 413);
  assert.equal((await submit({ body: "{" })).status, 400);
  assert.equal((await submit({ payload: { ...inquiry, companyWebsite: "spam" } })).status, 400);
  const invalid = await submit({ payload: { ...inquiry, email: "bad", subject: "Header\u0000injection" } });
  assert.equal(invalid.status, 422);
  const { errors } = await invalid.json();
  assert.deepEqual(Object.keys(errors).sort(), ["email", "subject"]);
  assert.equal(fetch.mock.callCount(), 0);
  for (let count = 0; count < 5; count++) assert.equal((await submit()).status, 200);
});

contactTest("reports offline when the server key is absent", async (_t, fetch) => {
  delete process.env.RESEND_API_KEY;
  assert.equal((await submit()).status, 503);
  assert.equal(fetch.mock.callCount(), 0);
});

contactTest("stays offline when SDK debug logging is enabled", async (_t, fetch) => {
  process.env.RESEND_DEBUG = "true";
  assert.equal((await submit()).status, 503);
  assert.equal(fetch.mock.callCount(), 0);
});

const providerFailure = { status: "error", message: "I couldn’t confirm that your message was sent. Try again or email me directly." };

contactTest("keeps provider error details out of the response", async (_t, fetch) => {
  const response = await submit();
  assert.equal(response.status, 502);
  assert.deepEqual(await response.json(), providerFailure);
  assert.equal(fetch.mock.callCount(), 1);
}, () => Response.json({ message: "private provider details" }, { status: 403 }));

contactTest("requires a provider receipt before reporting success", async () => {
  const response = await submit();
  assert.equal(response.status, 502);
  assert.deepEqual(await response.json(), providerFailure);
}, () => Response.json({}));

contactTest("applies the ten-second deadline and preserves the form error on timeout", async (t, fetch) => {
  const timeout = t.mock.method(AbortSignal, "timeout", () => AbortSignal.abort(new DOMException("Timed out", "TimeoutError")));
  const response = await submit();
  assert.equal(response.status, 502);
  assert.deepEqual(await response.json(), providerFailure);
  assert.deepEqual(timeout.mock.calls[0].arguments, [10_000]);
  assert.equal(fetch.mock.calls[0].arguments[1].signal.aborted, true);
}, async (_url, { signal }) => signal.throwIfAborted());

contactTest("throttles concurrent requests per Vercel IP and refills the window", async (_t, fetch) => {
  const responses = await Promise.all(Array.from({ length: 6 }, () => submit()));
  assert.deepEqual(responses.map(({ status }) => status).sort(), [200, 200, 200, 200, 200, 429]);
  const limited = responses.find(({ status }) => status === 429);
  assert.equal(limited.headers.get("retry-after"), "600");
  assert.equal(limited.headers.get("cache-control"), "no-store");
  assert.equal(fetch.mock.callCount(), 5);
  assert.equal((await submit({ ip: "192.0.2.2" })).status, 200);
  clock += windowMs;
  assert.equal((await submit()).status, 200);
});

contactTest("caps delivery attempts across all IPs in an instance", async (_t, fetch) => {
  for (let address = 1; address <= 30; address++) {
    assert.equal((await submit({ ip: `192.0.2.${address}` })).status, 200);
  }
  assert.equal((await submit({ ip: "192.0.2.31" })).status, 429);
  assert.equal(fetch.mock.callCount(), 30);
});

contactTest("shares a fallback bucket outside Vercel despite forwarded headers", async (_t, fetch) => {
  delete process.env.VERCEL;
  for (let address = 1; address <= 5; address++) {
    assert.equal((await submit({ ip: `192.0.2.${address}` })).status, 200);
  }
  assert.equal((await submit({ ip: "192.0.2.6" })).status, 429);
  assert.equal(fetch.mock.callCount(), 5);
});
