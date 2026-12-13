#!/usr/bin/env node
/**
 * Lekki audytor RWD oparty o Playwright (bez ciężkiego Playwright MCP!).
 * Działa międzyplatformowo na Windows (PowerShell), macOS i Linux (Node >= 18).
 *
 * Użycie:
 *   node rwd-check.mjs http://localhost:5173
 *   node rwd-check.mjs https://malkidesign.pl --out ./rwd-report --widths 1440,1024,768,390
 *
 * Wymaga lokalnie lub globalnie zainstalowanego pakietu `playwright`:
 *   npm i -D playwright && npx playwright install chromium
 */

import fs from "node:fs";
import path from "node:path";

const args = process.argv.slice(2);
const url = args.find((a) => !a.startsWith("--"));

if (!url || args.includes("--help") || args.includes("-h")) {
  console.log(`Użycie: node rwd-check.mjs <URL> [--out <katalog>] [--widths 1440,1024,768,390]`);
  process.exit(url ? 0 : 1);
}

const getArg = (flag, fallback) => {
  const idx = args.indexOf(flag);
  return idx !== -1 && args[idx + 1] ? args[idx + 1] : fallback;
};

const outDir = path.resolve(getArg("--out", "./rwd-report"));
const widths = getArg("--widths", "1440,1024,768,390")
  .split(",")
  .map((w) => Number.parseInt(w.trim(), 10))
  .filter((w) => Number.isFinite(w) && w > 0);

let playwright;
try {
  playwright = await import("playwright");
} catch {
  console.error(
    "Nie znaleziono pakietu 'playwright'. Zainstaluj go projektowo:\n  npm i -D playwright && npx playwright install chromium"
  );
  process.exit(2);
}

fs.mkdirSync(outDir, { recursive: true });

const browser = await playwright.chromium.launch({ headless: true });
const report = { url, checkedAt: new Date().toISOString(), viewports: [] };
let hasBlockingIssues = false;

try {
  for (const width of widths) {
    const height = width <= 480 ? 844 : 900;
    const context = await browser.newContext({ viewport: { width, height } });
    const page = await context.newPage();

    const consoleErrors = [];
    const pageErrors = [];

    page.on("console", (msg) => {
      if (msg.type() === "error") consoleErrors.push(msg.text());
    });
    page.on("pageerror", (err) => {
      pageErrors.push(String(err));
    });

    await page.goto(url, { waitUntil: "networkidle", timeout: 30000 });
    await page.waitForTimeout(450);

    const metrics = await page.evaluate(() => {
      const docEl = document.documentElement;
      const overflowPx = Math.max(0, docEl.scrollWidth - window.innerWidth);
      const imgs = Array.from(document.querySelectorAll("img"));
      const brokenImages = imgs
        .filter((img) => img.complete && img.naturalWidth === 0)
        .map((img) => img.getAttribute("src") || "(no src)");
      const missingAlt = imgs.filter((img) => !img.hasAttribute("alt")).length;
      const h1Count = document.querySelectorAll("h1").length;
      return {
        scrollWidth: docEl.scrollWidth,
        innerWidth: window.innerWidth,
        overflowPx,
        scrollHeight: docEl.scrollHeight,
        brokenImages,
        missingAlt,
        h1Count,
      };
    });

    const shotPath = path.join(outDir, `viewport-${width}.png`);
    await page.screenshot({ path: shotPath, fullPage: true });

    const viewportResult = {
      width,
      height,
      screenshot: shotPath,
      ...metrics,
      consoleErrors,
      pageErrors,
    };
    report.viewports.push(viewportResult);

    if (
      metrics.overflowPx > 1 ||
      metrics.brokenImages.length > 0 ||
      pageErrors.length > 0
    ) {
      hasBlockingIssues = true;
    }

    await context.close();
  }
} finally {
  await browser.close();
}

const reportPath = path.join(outDir, "report.json");
fs.writeFileSync(reportPath, JSON.stringify(report, null, 2), "utf8");

console.log(`\n=== RAPORT RWD: ${url} ===`);
for (const v of report.viewports) {
  const status =
    v.overflowPx <= 1 && v.brokenImages.length === 0 && v.pageErrors.length === 0
      ? "OK"
      : "WARN";
  console.log(
    `[${status}] ${v.width}px | overflow: ${v.overflowPx}px | brokenImg: ${v.brokenImages.length} | missingAlt: ${v.missingAlt} | h1: ${v.h1Count} | consoleErr: ${v.consoleErrors.length} | pageErr: ${v.pageErrors.length}`
  );
}
console.log(`Raport i screenshoty zapisano w: ${outDir}\n`);

process.exit(hasBlockingIssues ? 1 : 0);
