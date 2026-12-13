// Temporary, isolated Render proxy-chain diagnostic.
// No database, cookies, authentication, or persistent storage.
// Never returns or logs full client IP addresses.
const http = require("node:http");

const TEST_MARKER = "198.51.100.77"; // RFC 5737 documentation-only address
const hits = new Map();

function maskIp(value) {
  if (!value) return null;
  const v = String(value).trim().replace(/^\[|\]$/g, "");
  if (v === TEST_MARKER) return "TEST_MARKER";
  if (/^\d{1,3}(\.\d{1,3}){3}$/.test(v)) {
    const p = v.split(".");
    return p.slice(0, 3).join(".") + ".x";
  }
  if (v.includes(":")) return v.split(":").slice(0, 4).join(":") + ":…";
  return "present-unparsed";
}

function observe(req) {
  const rawXff = req.headers["x-forwarded-for"];
  const chain = rawXff ? String(rawXff).split(",").map(s => s.trim()).filter(Boolean) : [];
  const markerIndex = chain.indexOf(TEST_MARKER);
  return {
    xForwardedForPresent: chain.length > 0,
    xForwardedForHopCount: chain.length,
    xForwardedForChainMasked: chain.map(maskIp),
    spoofMarkerPresent: markerIndex !== -1,
    spoofMarkerIndexFromLeft: markerIndex === -1 ? null : markerIndex,
    xRealIpMasked: maskIp(req.headers["x-real-ip"]),
    cfConnectingIpMasked: maskIp(req.headers["cf-connecting-ip"]),
    trueClientIpMasked: maskIp(req.headers["true-client-ip"]),
    forwardedHeaderPresent: Boolean(req.headers.forwarded),
    socketPeerMasked: maskIp(req.socket.remoteAddress),
    diagnosticRequest: req.headers["x-diagnostic-probe"] === "1"
  };
}

function send(res, status, body) {
  res.writeHead(status, { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" });
  res.end(JSON.stringify(body, null, 2));
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, "http://localhost");
  if (url.pathname === "/health") return send(res, 200, { ok: true, diagnostic: "render-ip-chain", persistentStorage: false });

  if (url.pathname === "/probe") return send(res, 200, observe(req));

  if (url.pathname === "/run-check") {
    const now = Date.now();
    const recent = (hits.get(req.socket.remoteAddress) || []).filter(t => now - t < 60000);
    if (recent.length >= 3) return send(res, 429, { error: "rate_limited" });
    recent.push(now);
    hits.set(req.socket.remoteAddress, recent);

    const host = process.env.RENDER_EXTERNAL_HOSTNAME;
    if (!host || !host.endsWith(".onrender.com")) {
      return send(res, 503, { error: "render_external_hostname_unavailable" });
    }
    try {
      const response = await fetch("https://" + host + "/probe", {
        headers: { "x-forwarded-for": TEST_MARKER, "x-diagnostic-probe": "1", "cache-control": "no-cache" },
        signal: AbortSignal.timeout(10000)
      });
      const result = await response.json();
      return send(res, 200, {
        test: "outbound_request_with_documentation_only_spoof_marker",
        httpStatus: response.status,
        markerPreserved: result.spoofMarkerPresent,
        markerIndexFromLeft: result.spoofMarkerIndexFromLeft,
        observedHopCount: result.xForwardedForHopCount,
        observedChainMasked: result.xForwardedForChainMasked,
        xRealIpMasked: result.xRealIpMasked,
        cfConnectingIpMasked: result.cfConnectingIpMasked,
        trueClientIpMasked: result.trueClientIpMasked,
        socketPeerMasked: result.socketPeerMasked,
        note: "All IP values are masked; no request headers are logged."
      });
    } catch (error) {
      return send(res, 502, { error: "self_probe_failed", message: error.name || "request_error" });
    }
  }

  return send(res, 404, { error: "not_found" });
});

const port = Number(process.env.PORT || 10000);
server.listen(port, "0.0.0.0", () => {
  // Deliberately do not log request data or IP addresses.
  console.log("Render IP-chain diagnostic listening on port " + port);
});
