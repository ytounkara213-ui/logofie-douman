import test from "node:test";
import assert from "node:assert/strict";
import { getPhotoDecisionAction } from "../market-watch/photo-decision.js";

const future = new Date(Date.now() + 60_000).toISOString();
const past = new Date(Date.now() - 60_000).toISOString();

test("allows retrying a recorded rejection after link expiry with the matching token", () => {
  assert.equal(getPhotoDecisionAction({
    asset: { producer_decision: "rejected", producer_decision_expires_at: past },
    decision: "rejected",
    tokenMatches: true
  }), "retry_rejection");
});

test("rejects a retry after expiry when the token does not match", () => {
  assert.equal(getPhotoDecisionAction({
    asset: { producer_decision: "rejected", producer_decision_expires_at: past },
    decision: "rejected",
    tokenMatches: false
  }), "invalid_token");
});

test("does not allow a new decision with an expired token", () => {
  assert.equal(getPhotoDecisionAction({
    asset: { producer_decision: "pending", producer_decision_expires_at: past },
    decision: "rejected",
    tokenMatches: true
  }), "expired");
});

test("allows a new decision while the token is valid", () => {
  assert.equal(getPhotoDecisionAction({
    asset: { producer_decision: "pending", producer_decision_expires_at: future },
    decision: "rejected",
    tokenMatches: true
  }), "record_decision");
});

test("does not allow changing an already accepted decision", () => {
  assert.equal(getPhotoDecisionAction({
    asset: { producer_decision: "accepted", producer_decision_expires_at: future },
    decision: "rejected",
    tokenMatches: true
  }), "conflict");
});

test("returns already_decided for a repeated accepted decision with a valid link", () => {
  assert.equal(getPhotoDecisionAction({
    asset: { producer_decision: "accepted", producer_decision_expires_at: future },
    decision: "accepted",
    tokenMatches: true
  }), "already_decided");
});
