import express from "express";
import { rateLimit } from "express-rate-limit";

const app = express();
const allowedTestUsers = new Set(["admin-A", "admin-B"]);

function authenticateTestUser(req, res, next) {
  const userId = req.get("x-test-admin-id");
  if (!allowedTestUsers.has(userId)) {
    return res.status(401).json({ error: "unauthorized" });
  }
  req.adminUserId = userId;
  next();
}

const adminLimiter = rateLimit({
  windowMs: 60_000,
  limit: 2,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  keyGenerator: (req) => req.adminUserId
});

app.get("/admin-test", authenticateTestUser, adminLimiter, (_req, res) => {
  res.json({ ok: true });
});

const server = app.listen(0, "127.0.0.1", async () => {
  const { port } = server.address();
  const base = `http://127.0.0.1:${port}`;

  async function request(userId, forwardedFor) {
    const headers = {};
    if (userId) headers["x-test-admin-id"] = userId;
    if (forwardedFor) headers["x-forwarded-for"] = forwardedFor;
    const response = await fetch(base + "/admin-test", { headers });
    return response.status;
  }

  try {
    const results = {
      adminA: [
        await request("admin-A", "198.51.100.10"),
        await request("admin-A", "203.0.113.10"),
        await request("admin-A", "192.0.2.10")
      ],
      adminB: [
        await request("admin-B", "198.51.100.10"),
        await request("admin-B", "203.0.113.10")
      ],
      unauthenticated: await request(null, "198.51.100.10")
    };

    const passed =
      results.adminA.join(",") === "200,200,429" &&
      results.adminB.join(",") === "200,200" &&
      results.unauthenticated === 401;

    console.log(JSON.stringify({ results, passed }, null, 2));
    if (!passed) process.exitCode = 1;
  } catch (error) {
    console.error(error);
    process.exitCode = 1;
  } finally {
    server.close();
  }
});
