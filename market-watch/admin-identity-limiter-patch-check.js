import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import express from "express";
import { rateLimit } from "express-rate-limit";

const source = await readFile(new URL("./server.js", import.meta.url), "utf8");
assert.match(source, /keyGenerator:\s*req\s*=>\s*req\.adminUserId/);
assert.equal((source.match(/requireAdmin, adminLimiter/g) || []).length, 6);
assert.equal((source.match(/adminLimiter, requireAdmin/g) || []).length, 0);

const app = express();
const allowed = new Set(["admin-A", "admin-B"]);
function verifiedAdmin(req, res, next) {
  const id = req.get("x-test-verified-admin");
  if (!allowed.has(id)) return res.status(401).end();
  req.adminUserId = id;
  next();
}
const limiter = rateLimit({
  windowMs: 60_000,
  limit: 2,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  keyGenerator: req => req.adminUserId
});
app.get("/admin-test", verifiedAdmin, limiter, (_req, res) => res.status(200).end());

const server = app.listen(0, "127.0.0.1");
await new Promise(resolve => server.once("listening", resolve));
const base = `http://127.0.0.1:${server.address().port}`;
async function hit(id, forwardedFor) {
  const headers = {};
  if (id) headers["x-test-verified-admin"] = id;
  if (forwardedFor) headers["x-forwarded-for"] = forwardedFor;
  return (await fetch(base + "/admin-test", { headers })).status;
}
try {
  const results = {
    adminA: [
      await hit("admin-A", "198.51.100.10"),
      await hit("admin-A", "203.0.113.10"),
      await hit("admin-A", "192.0.2.10")
    ],
    adminB: [
      await hit("admin-B", "198.51.100.10"),
      await hit("admin-B", "203.0.113.10")
    ],
    unauthenticated: await hit(null, "198.51.100.10")
  };
  assert.deepEqual(results.adminA, [200, 200, 429]);
  assert.deepEqual(results.adminB, [200, 200]);
  assert.equal(results.unauthenticated, 401);
  console.log(JSON.stringify({ passed: true, sourceChecks: "6 routes + verified identity key", results }, null, 2));
} finally {
  await new Promise((resolve, reject) => server.close(error => error ? reject(error) : resolve()));
}
