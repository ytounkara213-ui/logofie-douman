import { chromium } from "playwright";

const browser = await chromium.launch({ headless: true });
try {
  const page = await browser.newPage();
  await page.route("https://xfrwnljycevxvhgcppqn.supabase.co/**", route => route.fulfill({status:200,contentType:"image/svg+xml",body:"<svg xmlns='http://www.w3.org/2000/svg' width='2' height='2'></svg>"}));
  page.on("pageerror", error => console.error("Erreur navigateur:", error.message));
  const response = await page.goto("http://127.0.0.1:8000/tests/catalogue-browser-harness.html", { waitUntil: "load" });
  if (!response?.ok()) throw new Error("Impossible de charger le banc d’essai.");
  await page.getByRole("button", { name: "Lancer les tests" }).click();
  await page.waitForFunction(() => {
    const status = document.querySelector("#status")?.textContent || "";
    return status.startsWith("Terminé :") || status === "Tests interrompus.";
  }, { timeout: 30000 });
  const status = await page.locator("#status").innerText();
  const results = await page.locator("#results").innerText();
  console.log(status);
  console.log(results);
  if (status !== "Terminé : tous les tests exécutés ont réussi." || results.includes("ÉCHEC —")) {
    process.exitCode = 1;
  }
} finally {
  await browser.close();
}
