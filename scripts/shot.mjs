// Utilitário de desenvolvimento: captura de ecrã com o Chromium do Playwright.
// Uso: node scripts/shot.mjs <url> <saida.png> [largura] [altura] [full=0|1]
import { chromium } from "playwright-core";
import os from "node:os";
import path from "node:path";

const [, , url, out, w = "1440", h = "900", full = "0", scrollY = "0"] = process.argv;
const executablePath =
  process.env.CHROME_PATH ||
  path.join(os.homedir(), ".cache/ms-playwright/chromium-1255/chrome-linux64/chrome");

const browser = await chromium.launch({ executablePath, args: ["--no-sandbox", "--disable-dev-shm-usage"] });
const page = await browser.newPage({ viewport: { width: Number(w), height: Number(h) }, deviceScaleFactor: 1 });
page.on("console", (msg) => {
  if (msg.type() === "error") console.log("CONSOLE ERROR:", msg.text());
});
page.on("pageerror", (err) => console.log("PAGE ERROR:", err.message));
await page.goto(url, { waitUntil: "networkidle", timeout: 60000 });
await page.waitForTimeout(1300);
if (full === "1") {
  await page.evaluate(async () => {
    const step = Math.floor(window.innerHeight * 0.7);
    const total = document.body.scrollHeight;
    for (let y = 0; y < total; y += step) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 160));
    }
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(900);
}
if (Number(scrollY) > 0) {
  await page.evaluate(async (target) => {
    const step = Math.floor(window.innerHeight * 0.6);
    for (let y = 0; y <= target; y += step) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 140));
    }
    window.scrollTo(0, target);
  }, Number(scrollY));
  await page.waitForTimeout(1000);
}
await page.screenshot({ path: out, fullPage: full === "1" });
await browser.close();
console.log("ok", out);
