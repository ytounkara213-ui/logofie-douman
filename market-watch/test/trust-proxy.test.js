import test from "node:test";
import assert from "node:assert/strict";
import express from "express";
import { rateLimit } from "express-rate-limit";

async function withServer(app, run) {
  const server = app.listen(0, "127.0.0.1");
  await new Promise((resolve, reject) => {
    server.once("listening", resolve);
    server.once("error", reject);
  });
  const address = server.address();
  try {
    await run(`http://127.0.0.1:${address.port}`);
  } finally {
    await new Promise((resolve, reject) => server.close(error => error ? reject(error) : resolve()));
  }
}

test("trust proxy = 1 uses the nearest forwarded client IP for rate limiting", async () => {
  const app = express();

  // Simulate one reverse proxy between the client and this test server.
  app.set("trust proxy", 1);

  const limiter = rateLimit({
    windowMs: 60_000,
    limit: 2,
    standardHeaders: false,
    legacyHeaders: false
  });

  app.get("/probe", limiter, (req, res) => {
    res.json({ ip: req.ip });
  });

  await withServer(app, async baseUrl => {
    const request = async forwardedFor => fetch(`${baseUrl}/probe`, {
      headers: { "X-Forwarded-For": forwardedFor }
    });

    const first = await request("198.51.100.10");
    assert.equal(first.status, 200);
    assert.equal((await first.json()).ip, "198.51.100.10");

    // A client-supplied leftmost address must not replace the rightmost
    // address added by the single trusted proxy.
    const spoofAttempt = await request("203.0.113.250, 198.51.100.10");
    assert.equal(spoofAttempt.status, 200);
    assert.equal((await spoofAttempt.json()).ip, "198.51.100.10");

    // Both requests above share one IP bucket; the third is rate limited.
    const limited = await request("198.51.100.10");
    assert.equal(limited.status, 429);

    // A different forwarded client IP receives an independent bucket.
    const otherClient = await request("198.51.100.11");
    assert.equal(otherClient.status, 200);
    assert.equal((await otherClient.json()).ip, "198.51.100.11");
  });
});
