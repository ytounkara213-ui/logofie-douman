import test, { before, after } from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";

process.env.NODE_ENV = "test";
const { app, setDatabaseForTests } = await import("../market-watch/server.js");

const productId = "123e4567-e89b-42d3-a456-426614174000";
const orderId = "223e4567-e89b-42d3-a456-426614174001";
const trackingToken = "unit-test-order-tracking-token-with-more-than-forty-characters";
let server;
let baseUrl;
let rpcArgs;
let rpcError;
let storedOrder;
let lookupCount;

function makeDatabase() {
  return {
    async rpc(name, args) {
      assert.ok(["create_market_order", "transition_market_order"].includes(name));
      rpcArgs = { name, args };
      return { data: name === "create_market_order" ? { ...storedOrder } : { ...storedOrder, status: args.p_new_status }, error: rpcError };
    },
    from(table) {
      assert.equal(table, "market_orders");
      const filters = {};
      const query = {
        select() { return query; },
        eq(key, value) { filters[key] = value; return query; },
        async maybeSingle() {
          lookupCount += 1;
          const expected = storedOrder.tracking_token_hash;
          return filters.id === orderId && filters.tracking_token_hash === expected
            ? { data: { ...storedOrder, tracking_token_hash: undefined }, error: null }
            : { data: null, error: null };
        }
      };
      return query;
    },
    storage: { from() { return {}; } }
  };
}

function reset(error = null) {
  rpcArgs = null;
  rpcError = error;
  lookupCount = 0;
  storedOrder = {
    id: orderId, product_name: "Miel naturel", quantity: 2, unit: "pot",
    unit_price: 3500, goods_total: 7000, delivery_locality: "Aniassué",
    status: "pending", status_note: null, created_at: "2026-12-09T00:00:00.000Z",
    updated_at: "2026-12-09T00:00:00.000Z",
    tracking_token_hash: createHash("sha256").update(trackingToken).digest("hex")
  };
  setDatabaseForTests(makeDatabase());
}

before(async () => {
  server = app.listen(0);
  await new Promise(resolve => server.once("listening", resolve));
  baseUrl = `http://127.0.0.1:${server.address().port}`;
});

after(async () => {
  if (server) await new Promise((resolve, reject) => server.close(error => error ? reject(error) : resolve()));
});

test("POST /api/orders validates fields and calls the transactional stock reservation RPC", async () => {
  reset();
  const response = await fetch(baseUrl + "/api/orders", {
    method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify({
      product_id: productId, buyer_name: "Acheteur Test", buyer_phone: "+2250700000000",
      delivery_locality: "Aniassué", quantity: 2, notes: "Retrait au marché"
    })
  });
  const body = await response.json();
  assert.equal(response.status, 201);
  assert.equal(rpcArgs.name, "create_market_order");
  assert.equal(rpcArgs.args.p_product_id, productId);
  assert.equal(rpcArgs.args.p_quantity, 2);
  assert.equal(rpcArgs.args.p_tracking_token_hash.length, 64);
  assert.notEqual(body.tracking_token, rpcArgs.args.p_tracking_token_hash);
  assert.equal(body.order.id, orderId);
});

test("POST /api/orders rejects invalid quantities before calling the database", async () => {
  reset();
  const response = await fetch(baseUrl + "/api/orders", {
    method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify({
      product_id: productId, buyer_name: "Acheteur Test", buyer_phone: "+2250700000000",
      delivery_locality: "Aniassué", quantity: -1
    })
  });
  assert.equal(response.status, 400);
  assert.equal(rpcArgs, null);
});

test("POST /api/orders reports an insufficient stock conflict", async () => {
  reset({ code: "P0001", message: "INSUFFICIENT_STOCK" });
  const response = await fetch(baseUrl + "/api/orders", {
    method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify({
      product_id: productId, buyer_name: "Acheteur Test", buyer_phone: "+2250700000000",
      delivery_locality: "Aniassué", quantity: 3
    })
  });
  const body = await response.json();
  assert.equal(response.status, 409);
  assert.match(body.error, /stock/);
});

test("CORS allows the private order tracking header from GitHub Pages", async () => {
  const response = await fetch(baseUrl + "/api/orders/" + orderId, {
    method: "OPTIONS",
    headers: {
      origin: "https://ytounkara213-ui.github.io",
      "access-control-request-method": "GET",
      "access-control-request-headers": "x-order-token"
    }
  });
  assert.equal(response.status, 204);
  assert.match(response.headers.get("access-control-allow-headers") || "", /x-order-token/i);
});

test("GET /api/orders/:id requires the private tracking token", async () => {
  reset();
  const response = await fetch(baseUrl + "/api/orders/" + orderId);
  assert.equal(response.status, 404);
  assert.equal(lookupCount, 0);
});

test("GET /api/orders/:id returns only the order protected by its tracking token", async () => {
  reset();
  const response = await fetch(baseUrl + "/api/orders/" + orderId, {
    headers: { "x-order-token": trackingToken }
  });
  assert.equal(response.status, 200);
  assert.equal(lookupCount, 1);
  const body = await response.json();
  assert.equal(body.order.id, orderId);
  assert.equal(body.order.tracking_token_hash, undefined);
});
