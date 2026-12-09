import test from "node:test";
import assert from "node:assert/strict";
import http from "node:http";
import express from "express";
import { rateLimit } from "express-rate-limit";

async function listen(server) {
  await new Promise((resolve, reject) => {
    server.once("listening", resolve);
    server.once("error", reject);
    server.listen(0, "127.0.0.1");
  });
  return server.address().port;
}

async function close(server) {
  await new Promise((resolve, reject) => {
    server.close(error => error ? reject(error) : resolve());
  });
}

test("trust proxy = 1 uses the address appended by the trusted proxy", async () => {
  const app = express();

  // The application trusts exactly the proxy directly in front of it.
  app.set("trust proxy", 1);

  app.get("/probe", rateLimit({
    windowMs: 60_000,
    limit: 2,
    standardHeaders: false,
    legacyHeaders: false
  }), (req, res) => {
    res.json({ ip: req.ip });
  });

  const appServer = http.createServer(app);
  const appPort = await listen(appServer);

  // Simulate Render's reverse proxy: preserve a client-supplied XFF chain,
  // then append the address observed by the proxy as the nearest client hop.
  const proxyServer = http.createServer((incoming, outgoing) => {
    const forwarded = incoming.headers["x-forwarded-for"];
    const observedClientIp = incoming.headers["x-test-client-ip"];
    const forwardedFor = [forwarded, observedClientIp].filter(Boolean).join(", ");
    const headers = { ...incoming.headers, "x-forwarded-for": forwardedFor };
    delete headers["x-test-client-ip"];

    const upstream = http.request({
      hostname: "127.0.0.1",
      port: appPort,
      path: incoming.url,
      method: incoming.method,
      headers
    }, response => {
      outgoing.writeHead(response.statusCode || 500, response.headers);
      response.pipe(outgoing);
    });
    upstream.on("error", error => {
      outgoing.writeHead(502);
      outgoing.end(error.message);
    });
    incoming.pipe(upstream);
  });

  const proxyPort = await listen(proxyServer);

  try {
    const request = (actualClientIp, spoofedXff) => fetch(
      `http://127.0.0.1:${proxyPort}/probe`,
      {
        headers: {
          "X-Test-Client-IP": actualClientIp,
          ...(spoofedXff ? { "X-Forwarded-For": spoofedXff } : {})
        }
      }
    );

    const first = await request("198.51.100.10");
    assert.equal(first.status, 200);
    assert.equal((await first.json()).ip, "198.51.100.10");

    // A forged leftmost address cannot override the real address appended
    // by the trusted proxy as the nearest forwarded hop.
    const spoofAttempt = await request("198.51.100.10", "203.0.113.250");
    assert.equal(spoofAttempt.status, 200);
    assert.equal((await spoofAttempt.json()).ip, "198.51.100.10");

    // Both requests share the real client's bucket; the third is limited.
    const limited = await request("198.51.100.10", "192.0.2.99");
    assert.equal(limited.status, 429);

    // A different address observed by the proxy gets a separate bucket.
    const otherClient = await request("198.51.100.11");
    assert.equal(otherClient.status, 200);
    assert.equal((await otherClient.json()).ip, "198.51.100.11");
  } finally {
    await close(proxyServer);
    await close(appServer);
  }
});
