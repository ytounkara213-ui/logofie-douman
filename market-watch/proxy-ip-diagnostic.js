import assert from "node:assert/strict";
import express from "express";
import { rateLimit } from "express-rate-limit";

const cases = [
  {
    name: "chaine_observee",
    xff: "160.155.185.10, 104.23.124.10, 10.193.35.10",
    expected: { 0: "::ffff:127.0.0.1", 1: "10.193.35.10", 2: "104.23.124.10", 3: "160.155.185.10" }
  },
  {
    name: "marqueur_de_test_en_tete",
    xff: "198.51.100.77, 160.155.185.10, 104.23.124.10, 10.193.35.10",
    expected: { 0: "::ffff:127.0.0.1", 1: "10.193.35.10", 2: "104.23.124.10", 3: "160.155.185.10" }
  }
];

async function inspect(hops, testCase) {
  const app = express();
  app.set("trust proxy", hops);
  app.get("/probe", rateLimit({
    windowMs: 60_000,
    limit: 10,
    standardHeaders: "draft-8",
    legacyHeaders: false
  }), (req, res) => {
    res.json({ reqIp: req.ip, ips: req.ips });
  });

  const server = await new Promise(resolve => {
    const instance = app.listen(0, "127.0.0.1", () => resolve(instance));
  });
  try {
    const { port } = server.address();
    const response = await fetch(`http://127.0.0.1:${port}/probe`, {
      headers: { "X-Forwarded-For": testCase.xff }
    });
    assert.equal(response.status, 200);
    const body = await response.json();
    return { trustProxy: hops, reqIp: body.reqIp, ips: body.ips };
  } finally {
    await new Promise((resolve, reject) => server.close(error => error ? reject(error) : resolve()));
  }
}

for (const testCase of cases) {
  console.log(`\nCASE: ${testCase.name}`);
  for (const hops of [0, 1, 2, 3]) {
    const result = await inspect(hops, testCase);
    console.log(JSON.stringify(result));
    if (testCase.name === "chaine_observee") {
      assert.equal(result.reqIp, testCase.expected[hops]);
    }
  }
}
console.log("\nDiagnostic terminé : ces résultats décrivent Express en local, pas la topologie Render réelle.");
