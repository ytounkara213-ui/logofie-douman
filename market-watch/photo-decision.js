export function getPhotoDecisionAction({ asset, decision, tokenMatches, now = Date.now() }) {
  if (!tokenMatches) return "invalid_token";

  // A recorded rejection may retry Storage cleanup after the original link expires.
  if (asset?.producer_decision === "rejected" && decision === "rejected") {
    return "retry_rejection";
  }

  const expiresAt = new Date(asset?.producer_decision_expires_at).getTime();
  if (!Number.isFinite(expiresAt) || expiresAt < now) return "expired";

  if (asset?.producer_decision === decision) return "already_decided";
  if (asset?.producer_decision !== "pending") return "conflict";
  return "record_decision";
}
