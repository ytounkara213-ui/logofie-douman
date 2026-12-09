import test from "node:test";
import assert from "node:assert/strict";
import { removePhotoFiles, removePhotoFilesWithRetry, removeRejectedPhotoFiles } from "../market-watch/photo-cleanup.js";

test("removes original and enhanced files for a rejected photo", async () => {
  let removed;
  const storage = { remove: async paths => { removed = paths; return { data: paths, error: null }; } };
  const asset = {
    id: "123e4567-e89b-42d3-a456-426614174000",
    producer_decision: "rejected",
    original_photo_path: "123e4567-e89b-42d3-a456-426614174000/original.jpg",
    enhanced_photo_path: "123e4567-e89b-42d3-a456-426614174000/enhanced.webp"
  };

  const result = await removeRejectedPhotoFiles(storage, asset);
  assert.deepEqual(result, ["123e4567-e89b-42d3-a456-426614174000/original.jpg", "123e4567-e89b-42d3-a456-426614174000/enhanced.webp"]);
  assert.deepEqual(removed, result);
});

test("does not remove files for an accepted photo", async () => {
  let called = false;
  const storage = { remove: async () => { called = true; return { error: null }; } };
  await assert.rejects(
    removeRejectedPhotoFiles(storage, { id: "123e4567-e89b-42d3-a456-426614174000", producer_decision: "accepted", original_photo_path: "a", enhanced_photo_path: "b" }),
    /Only rejected/
  );
  assert.equal(called, false);
});

test("reports missing paths without calling Storage", async () => {
  let called = false;
  const storage = { remove: async () => { called = true; return { error: null }; } };
  await assert.rejects(
    removeRejectedPhotoFiles(storage, { id: "123e4567-e89b-42d3-a456-426614174000", producer_decision: "rejected", original_photo_path: "a", enhanced_photo_path: "" }),
    /missing a storage path/
  );
  assert.equal(called, false);
});

test("surfaces Storage failures so cleanup can be retried", async () => {
  const storage = { remove: async () => ({ error: { message: "temporary outage" } }) };
  await assert.rejects(
    removeRejectedPhotoFiles(storage, { id: "123e4567-e89b-42d3-a456-426614174000", producer_decision: "rejected", original_photo_path: "123e4567-e89b-42d3-a456-426614174000/original.jpg", enhanced_photo_path: "123e4567-e89b-42d3-a456-426614174000/enhanced.webp" }),
    /temporary outage/
  );
});

test("refuses paths that point outside the asset folder", async () => {
  let called = false;
  const storage = { remove: async () => { called = true; return { error: null }; } };
  await assert.rejects(
    removePhotoFiles(storage, "123e4567-e89b-42d3-a456-426614174000", [
      "123e4567-e89b-42d3-a456-426614174001/original.jpg"
    ]),
    /does not belong to this asset/
  );
  assert.equal(called, false);
});

test("refuses traversal and malformed asset identifiers", async () => {
  let called = false;
  const storage = { remove: async () => { called = true; return { error: null }; } };
  await assert.rejects(
    removePhotoFiles(storage, "not-a-uuid", ["not-a-uuid/original.jpg"]),
    /invalid identifier/
  );
  await assert.rejects(
    removePhotoFiles(storage, "123e4567-e89b-42d3-a456-426614174000", [
      "123e4567-e89b-42d3-a456-426614174000/../other/original.jpg"
    ]),
    /does not belong to this asset/
  );
  assert.equal(called, false);
});

test("retries a transient upload-cleanup failure and succeeds", async () => {
  let attempts = 0;
  const storage = {
    remove: async paths => {
      attempts += 1;
      return attempts === 1
        ? { error: { message: "temporary outage" } }
        : { data: paths, error: null };
    }
  };
  const result = await removePhotoFilesWithRetry(
    storage,
    "123e4567-e89b-42d3-a456-426614174000",
    ["123e4567-e89b-42d3-a456-426614174000/original.jpg"],
    { attempts: 3, delayMs: 0 }
  );
  assert.equal(attempts, 2);
  assert.deepEqual(result, ["123e4567-e89b-42d3-a456-426614174000/original.jpg"]);
});

test("stops after the configured maximum cleanup attempts", async () => {
  let attempts = 0;
  const storage = { remove: async () => { attempts += 1; return { error: { message: "persistent outage" } }; } };
  await assert.rejects(
    removePhotoFilesWithRetry(
      storage,
      "123e4567-e89b-42d3-a456-426614174000",
      ["123e4567-e89b-42d3-a456-426614174000/original.jpg"],
      { attempts: 3, delayMs: 0 }
    ),
    /persistent outage/
  );
  assert.equal(attempts, 3);
});
