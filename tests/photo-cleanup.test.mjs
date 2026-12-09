import test from "node:test";
import assert from "node:assert/strict";
import { removeRejectedPhotoFiles } from "../market-watch/photo-cleanup.js";

test("removes original and enhanced files for a rejected photo", async () => {
  let removed;
  const storage = { remove: async paths => { removed = paths; return { data: paths, error: null }; } };
  const asset = {
    producer_decision: "rejected",
    original_photo_path: "asset-1/original.jpg",
    enhanced_photo_path: "asset-1/enhanced.webp"
  };

  const result = await removeRejectedPhotoFiles(storage, asset);
  assert.deepEqual(result, ["asset-1/original.jpg", "asset-1/enhanced.webp"]);
  assert.deepEqual(removed, result);
});

test("does not remove files for an accepted photo", async () => {
  let called = false;
  const storage = { remove: async () => { called = true; return { error: null }; } };
  await assert.rejects(
    removeRejectedPhotoFiles(storage, { producer_decision: "accepted", original_photo_path: "a", enhanced_photo_path: "b" }),
    /Only rejected/
  );
  assert.equal(called, false);
});

test("reports missing paths without calling Storage", async () => {
  let called = false;
  const storage = { remove: async () => { called = true; return { error: null }; } };
  await assert.rejects(
    removeRejectedPhotoFiles(storage, { producer_decision: "rejected", original_photo_path: "a", enhanced_photo_path: "" }),
    /missing a storage path/
  );
  assert.equal(called, false);
});

test("surfaces Storage failures so cleanup can be retried", async () => {
  const storage = { remove: async () => ({ error: { message: "temporary outage" } }) };
  await assert.rejects(
    removeRejectedPhotoFiles(storage, { producer_decision: "rejected", original_photo_path: "a", enhanced_photo_path: "b" }),
    /temporary outage/
  );
});
