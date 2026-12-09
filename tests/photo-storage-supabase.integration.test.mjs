import test from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
const require = createRequire(new URL("../market-watch/package.json", import.meta.url));
const { createClient } = require("@supabase/supabase-js");

const supabaseUrl = process.env.SUPABASE_URL;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
assert.ok(supabaseUrl, "SUPABASE_URL is required for the local Storage integration test");
assert.ok(serviceKey, "SUPABASE_SERVICE_ROLE_KEY is required for the local Storage integration test");
const supabaseHost = new URL(supabaseUrl).hostname;
assert.ok(["127.0.0.1", "localhost"].includes(supabaseHost), "Integration tests are allowed only against local Supabase; remote projects are forbidden.");

const { app } = await import("../market-watch/server.js");
const admin = createClient(supabaseUrl, serviceKey, {
  auth: { persistSession: false, autoRefreshToken: false }
});
const bucket = "market-product-photos";
const png = Buffer.from(
  "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+/WQAAAABJRU5ErkJggg==",
  "base64"
);
const server = app.listen(0, "127.0.0.1");
await new Promise((resolve, reject) => {
  server.once("listening", resolve);
  server.once("error", reject);
});
const baseUrl = `http://127.0.0.1:${server.address().port}`;

async function uploadPhoto() {
  const response = await fetch(`${baseUrl}/api/product-photos`, {
    method: "POST",
    headers: {
      "Content-Type": "image/png",
      "X-Producer-Name": "Producteur Test Local",
      "X-Producer-Phone": "0700000000",
      "X-Photo-Consent": "true"
    },
    body: png
  });
  const body = await response.json();
  assert.equal(response.status, 201, JSON.stringify(body));
  assert.ok(body.asset?.id);
  assert.ok(body.decisionToken);
  assert.match(body.originalPreviewUrl, /\/object\/sign\//);
  assert.match(body.enhancedPreviewUrl, /\/object\/sign\//);
  for (const url of [body.originalPreviewUrl, body.enhancedPreviewUrl]) {
    const preview = await fetch(url);
    assert.equal(preview.status, 200, "signed private preview must be readable");
  }
  return body;
}

test("real local Supabase Storage: private upload, signed previews, rejection cleanup and accepted listing", async t => {
  t.after(async () => {
    await new Promise(resolve => server.close(resolve));
  });

  const rejected = await uploadPhoto();
  const rejectResponse = await fetch(`${baseUrl}/api/product-photos/${rejected.asset.id}/decision`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ decision_token: rejected.decisionToken, decision: "rejected" })
  });
  const rejectBody = await rejectResponse.json();
  assert.equal(rejectResponse.status, 200, JSON.stringify(rejectBody));
  assert.match(rejectBody.message, /supprimés/i);

  const rejectedFiles = await admin.storage.from(bucket).list(rejected.asset.id);
  assert.ifError(rejectedFiles.error);
  assert.deepEqual(rejectedFiles.data, [], "both rejected objects must really be absent from local Storage");

  const accepted = await uploadPhoto();
  const acceptResponse = await fetch(`${baseUrl}/api/product-photos/${accepted.asset.id}/decision`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ decision_token: accepted.decisionToken, decision: "accepted" })
  });
  const acceptBody = await acceptResponse.json();
  assert.equal(acceptResponse.status, 200, JSON.stringify(acceptBody));

  const listingPayload = {
    product: "Apiculture et produits de la ruche — Miel",
    description: "Miel de test local",
    producer: "Producteur Test Local",
    phone: "0700000000",
    locality: "Aniassué",
    quantity: 2.5,
    unit: "pot",
    price: 5000,
    photo_asset_id: accepted.asset.id
  };
  const listingResponse = await fetch(`${baseUrl}/api/products`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(listingPayload)
  });
  const listingBody = await listingResponse.json();
  assert.equal(listingResponse.status, 201, JSON.stringify(listingBody));
  assert.equal(listingBody.product.status, "pending");

  const retainedFiles = await admin.storage.from(bucket).list(accepted.asset.id);
  assert.ifError(retainedFiles.error);
  assert.equal(retainedFiles.data.length, 2, "accepted original and enhanced photos must remain stored privately");

  const publicProducts = await fetch(`${baseUrl}/api/products`).then(response => response.json());
  assert.deepEqual(publicProducts.products, [], "pending listing must not be publicly visible");

  const duplicateResponse = await fetch(`${baseUrl}/api/products`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(listingPayload)
  });
  const duplicateBody = await duplicateResponse.json();
  assert.equal(duplicateResponse.status, 200, JSON.stringify(duplicateBody));
  assert.equal(duplicateBody.product.id, listingBody.product.id, "retry must not create a duplicate listing");

  // Exercise the unique index under a genuine simultaneous first submission.
  const concurrentPhoto = await uploadPhoto();
  const concurrentAccept = await fetch(`${baseUrl}/api/product-photos/${concurrentPhoto.asset.id}/decision`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ decision_token: concurrentPhoto.decisionToken, decision: "accepted" })
  });
  const concurrentAcceptBody = await concurrentAccept.json();
  assert.equal(concurrentAccept.status, 200, JSON.stringify(concurrentAcceptBody));

  const concurrentPayload = {
    ...listingPayload,
    product: "Apiculture et produits de la ruche — Miel concurrent",
    photo_asset_id: concurrentPhoto.asset.id
  };
  const concurrentResponses = await Promise.all([1, 2].map(() => fetch(`${baseUrl}/api/products`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(concurrentPayload)
  })));
  const concurrentBodies = await Promise.all(concurrentResponses.map(response => response.json()));
  assert.deepEqual(
    concurrentResponses.map(response => response.status).sort((a, b) => a - b),
    [200, 201],
    "one simultaneous request creates the listing and the other receives the same listing idempotently"
  );
  assert.equal(concurrentBodies[0].product.id, concurrentBodies[1].product.id);
  const concurrentCount = await admin.from("product_listings")
    .select("id", { count: "exact", head: true })
    .eq("photo_asset_id", concurrentPhoto.asset.id);
  assert.ifError(concurrentCount.error);
  assert.equal(concurrentCount.count, 1, "the same photo must be linked to exactly one listing");
});
