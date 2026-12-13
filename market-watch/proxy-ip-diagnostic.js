import assert from "node:assert/strict";
import express from "express";
import { rateLimit } from "express-rate-limit";

const observed = "160.155.185.10, 104.23.124.10, 10.193.35.10";
const spoofed = "198.51.100.77, 160.155.185.10, 104.23.124.10, 10.193.35.10";
const shortPath = "198.51.100.77";

async function requestWithTrust(hops, xff, extra = {}) {
  const app = express();
  app.set("trust proxy", hops);
  app.get("/probe", (req, res) => res.json({ ip: req.ip, ips: req.ips }));
  const server = await new Promise(resolve => {
    const instance = app.listen(0, "127.0.0.1", () => resolve(instance));
  });
  try {
    const response = await fetch(`http://127.0.0.1:${server.address().port}/probe`, {
      headers: { "X-Forwarded-For": xff, ...extra }
    });
    assert.equal(response.status, 200);
    return response.json();
  } finally {
    await new Promise((resolve, reject) => server.close(error => error ? reject(error) : resolve()));
  }
}

async function checkRateLimitKeyIsolation() {
  const app = express();
  app.set("trust proxy", 3);
  app.get("/limited", rateLimit({
    windowMs: 60_000,
    limit: 2,
    standardHeaders: "draft-8",
    legacyHeaders: false
  }), (req, res) => res.json({ ip: req.ip }));
  const server = await new Promise(resolve => {
    const instance = app.listen(0, "127.0.0.1", () => resolve(instance));
  });
  try {
    const url = `http://127.0.0.1:${server.address().port}/limited`;
    const call = xff => fetch(url, { headers: { "X-Forwarded-For": xff } });
    const a1 = await call("160.155.185.10, 104.23.124.10, 10.193.35.10");
    const a2 = await call("160.155.185.10, 104.23.124.10, 10.193.35.10");
    const a3 = await call("160.155.185.10, 104.23.124.10, 10.193.35.10");
    const b1 = await call("160.155.185.11, 104.23.124.10, 10.193.35.10");
    assert.equal(a1.status, 200);
    assert.equal(a2.status, 200);
    assert.equal(a3.status, 429, "la même IP doit atteindre sa limite");
    assert.equal(b1.status, 200, "une autre IP doit avoir une clé distincte");
    return { sameIpStatuses: [a1.status, a2.status, a3.status], otherIpStatus: b1.status };
  } finally {
    await new Promise((resolve, reject) => server.close(error => error ? reject(error) : resolve()));
  }
}

for (const hops of [0, 1, 2, 3]) {
  const result = await requestWithTrust(hops, observed);
  console.log("observed", JSON.stringify({ hops, ...result }));
}
const spoofResult = await requestWithTrust(3, spoofed);
console.log("spoofed_four_entries_trust3", JSON.stringify(spoofResult));
assert.equal(spoofResult.ip, "160.155.185.10",
  "avec trois sauts de confiance, le marqueur en tête ne doit pas devenir req.ip");

const shortResult = await requestWithTrust(3, shortPath);
console.log("short_chain_trust3", JSON.stringify(shortResult));
assert.equal(shortResult.ip, "198.51.100.77",
  "démonstration : une chaîne plus courte peut rendre l'adresse déclarée fiable");

console.log("rate_limit_key_isolation", JSON.stringify(await checkRateLimitKeyIsolation()));
console.log("Diagnostic local terminé. Il ne prouve pas à lui seul la topologie ni le comportement réel de Render.");
