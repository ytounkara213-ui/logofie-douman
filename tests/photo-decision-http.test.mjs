import test, { before, after } from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";

process.env.NODE_ENV = "test";
const { app, setDatabaseForTests } = await import("../market-watch/server.js");

const assetId = "123e4567-e89b-42d3-a456-426614174000";
const token = "test-producer-decision-token-with-more-than-forty-characters";
const tokenHash = createHash("sha256").update(token).digest("hex");
let server;
let baseUrl;
let state;
let removeCalls;
let storageError;
let updateCalls;

function makeDatabase() {
  const database = {
    from(table) {
      assert.equal(table, "product_photo_assets");
      const query = {
        update(payload) {
          updateCalls += 1;
          state = { ...state, ...payload };
          return query;
        },
        select() { return query; },
        eq() { return query; },
        async maybeSingle() {
          if (updateCalls) {
            return {
              data: { id: assetId, producer_decision: state.producer_decision, producer_decided_at: state.producer_decided_at },
              error: null
            };
          }
          return { data: { ...state }, error: null };
        }
      };
      return query;
    },
    storage: {
      from(bucket) {
        assert.equal(bucket, "market-product-photos");
        return {
          async remove(paths) {
            removeCalls.push(paths);
            return { data: storageError ? null : paths, error: storageError };
          }
        };
      }
    }
  };
  return database;
}

function resetAsset(decision = "pending", expiresAt = new Date(Date.now() + 60_000).toISOString()) {
  state = {
    id: assetId,
    original_photo_path: `${assetId}/original.jpg`,
    enhanced_photo_path: `${assetId}/enhanced.webp`,
    producer_decision_token_hash: tokenHash,
    producer_decision_expires_at: expiresAt,
    producer_decision: decision
  };
  removeCalls = [];
  storageError = null;
  updateCalls = 0;
  setDatabaseForTests(makeDatabase());
}

async function decide(decisionToken = token) {
  return fetch(`${baseUrl}/api/product-photos/${assetId}/decision`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ decision: "rejected", decision_token: decisionToken })
  });
}

before(async () => {
  server = app.listen(0);
  await new Promise(resolve => server.once("listening", resolve));
  baseUrl = `http://127.0.0.1:${server.address().port}`;
});

after(async () => {
  if (server) await new Promise((resolve, reject) => server.close(error => error ? reject(error) : resolve()));
});

test("HTTP: Express trusts exactly one proxy hop for Render", () => {\n  assert.equal(app.get("trust proxy"), 1);\n});\n\ntest("HTTP: a valid rejection is recorded and both private photos are removed", async () => {
  resetAsset();
  const response = await decide();
  const body = await response.json();
  assert.equal(response.status, 200);
  assert.equal(state.producer_decision, "rejected");
  assert.deepEqual(removeCalls, [[state.original_photo_path, state.enhanced_photo_path]]);
  assert.match(body.message, /fichiers supprimés/);
});

test("HTTP: retrying a recorded rejection after expiry repeats private cleanup", async () => {
  resetAsset("rejected", new Date(Date.now() - 60_000).toISOString());
  const response = await decide();
  assert.equal(response.status, 200);
  assert.equal(removeCalls.length, 1);
  assert.equal(updateCalls, 0);
});

test("HTTP: an invalid token is forbidden and never calls Storage", async () => {
  resetAsset();
  const response = await decide("wrong-token-with-a-length-greater-than-forty-characters");
  assert.equal(response.status, 403);
  assert.equal(removeCalls.length, 0);
  assert.equal(updateCalls, 0);
});

test("HTTP: a Storage outage returns 503 without claiming deletion succeeded", async () => {
  resetAsset();
  storageError = { message: "simulated Storage outage" };
  const response = await decide();
  const body = await response.json();
  assert.equal(response.status, 503);
  assert.equal(state.producer_decision, "rejected");
  assert.match(body.error, /suppression des photos non confirmée/);
  assert.doesNotMatch(body.error, /fichiers photo supprimés/);
  assert.equal(removeCalls.length, 1);
});
