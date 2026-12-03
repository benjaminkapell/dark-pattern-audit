#!/usr/bin/env node
// Evidence helper for the dark-pattern audit.
// For each URL: desktop + mobile full-page screenshots, the visible text,
// and a log of third-party requests and cookies that appear BEFORE any click.
// With --reload it loads each page twice and lists text that changed
// (a restarting countdown or a random "only 3 left" shows up there).
//
// Usage:
//   npm install --prefix scripts            (once)
//   node scripts/capture.mjs <url> [url ...] [--out audit/evidence] [--wait 3000] [--reload]
//
// Read-only: it never clicks, types or submits anything.

import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
let pw;
try { pw = require("playwright"); }
catch { console.error("Playwright is missing. Run: npm install --prefix scripts"); process.exit(1); }
const { chromium, devices } = pw;

const args = process.argv.slice(2);
const urls = [];
let out = "audit/evidence", wait = 3000, reload = false;
for (let i = 0; i < args.length; i++) {
  if (args[i] === "--out") out = args[++i];
  else if (args[i] === "--wait") wait = Number(args[++i]);
  else if (args[i] === "--reload") reload = true;
  else if (args[i] === "--help" || args[i] === "-h") { console.log("node capture.mjs <url> [url ...] [--out dir] [--wait ms] [--reload]"); process.exit(0); }
  else urls.push(args[i]);
}
if (!urls.length) { console.error("Give at least one URL. Example: node scripts/capture.mjs https://example.com"); process.exit(1); }
await mkdir(out, { recursive: true });

async function launch() {
  try { return await chromium.launch({ channel: "chrome" }); }   // installed Google Chrome, no download
  catch {
    try { return await chromium.launch(); }
    catch { console.error("No browser found. Install Google Chrome, or run: npx --prefix scripts playwright install chromium"); process.exit(1); }
  }
}

const slug = u => {
  const x = new URL(u);
  return ((x.hostname + x.pathname).replace(/[^a-z0-9]+/gi, "-").replace(/^-|-$/g, "") || "page").slice(0, 80);
};
const isThirdParty = (req, pageUrl) => {
  try {
    const a = new URL(req).hostname.split(".").slice(-2).join(".");
    const b = new URL(pageUrl).hostname.split(".").slice(-2).join(".");
    return a !== b && !req.startsWith("data:");
  } catch { return false; }
};

async function visibleText(page) {
  return page.evaluate(() => document.body ? document.body.innerText : "");
}

async function capture(browser, url, profile) {
  const ctxOpts = profile === "mobile" ? { ...devices["iPhone 13"] } : { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 };
  const ctx = await browser.newContext({ ...ctxOpts, locale: "en-GB" });
  const page = await ctx.newPage();
  const requests = [];
  page.on("request", r => requests.push({ method: r.method(), url: r.url(), type: r.resourceType() }));
  const name = `${slug(url)}_${profile}`;
  let status = null;
  try {
    const res = await page.goto(url, { waitUntil: "load", timeout: 45000 });
    status = res ? res.status() : null;
  } catch (e) {
    await ctx.close();
    return { url, profile, error: String(e.message || e).split("\n")[0] };
  }
  await page.waitForTimeout(wait);
  // scroll through once so lazy content and scroll-triggered pop-ups appear
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 120)); }
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(500);
  await page.screenshot({ path: join(out, `${name}_viewport.png`) });
  await page.screenshot({ path: join(out, `${name}_full.png`), fullPage: true });
  const text1 = await visibleText(page);
  await writeFile(join(out, `${name}_text.txt`), text1);
  const cookies = await ctx.cookies();

  let changed = [];
  if (reload) {
    await page.waitForTimeout(2000);
    await page.reload({ waitUntil: "load" });
    await page.waitForTimeout(wait);
    const text2 = await visibleText(page);
    const a = new Set(text1.split("\n").map(s => s.trim()).filter(Boolean));
    const b = text2.split("\n").map(s => s.trim()).filter(Boolean);
    changed = b.filter(l => !a.has(l) && /\d/.test(l)).slice(0, 40);
    await page.screenshot({ path: join(out, `${name}_reload_viewport.png`) });
  }
  await ctx.close();
  const third = requests.filter(r => isThirdParty(r.url, url));
  return {
    url, profile, status,
    screenshots: [`${name}_viewport.png`, `${name}_full.png`].concat(reload ? [`${name}_reload_viewport.png`] : []),
    thirdPartyHostsBeforeConsent: [...new Set(third.map(r => new URL(r.url).hostname))],
    thirdPartyPostsBeforeConsent: third.filter(r => r.method !== "GET").map(r => r.url).slice(0, 20),
    cookiesBeforeConsent: cookies.map(c => ({ name: c.name, domain: c.domain, expires: c.expires > 0 ? new Date(c.expires * 1000).toISOString().slice(0, 10) : "session" })),
    changedAfterReload: changed
  };
}

const browser = await launch();
const results = [];
for (const url of urls) {
  for (const profile of ["desktop", "mobile"]) {
    process.stdout.write(`${profile.padEnd(7)} ${url} … `);
    const r = await capture(browser, url, profile);
    results.push(r);
    console.log(r.error ? `failed: ${r.error}` : "ok");
  }
}
await browser.close();

await writeFile(join(out, "capture_log.json"), JSON.stringify({ capturedAt: new Date().toISOString(), results }, null, 2));
const md = ["# Capture log", "", `Captured ${new Date().toISOString()}. Nothing was clicked, typed or submitted.`, ""];
for (const r of results) {
  md.push(`## ${r.url} (${r.profile})`);
  if (r.error) { md.push(`Failed: ${r.error}`, ""); continue; }
  md.push(`- HTTP status: ${r.status}`);
  md.push(`- Screenshots: ${r.screenshots.map(s => "`" + s + "`").join(", ")}`);
  md.push(`- Third-party hosts loaded before any click: ${r.thirdPartyHostsBeforeConsent.length ? r.thirdPartyHostsBeforeConsent.join(", ") : "none"}`);
  if (r.thirdPartyPostsBeforeConsent.length) md.push(`- Third-party POST/PUT requests before any click: ${r.thirdPartyPostsBeforeConsent.length} (see capture_log.json)`);
  md.push(`- Cookies set before any click: ${r.cookiesBeforeConsent.length ? r.cookiesBeforeConsent.map(c => `${c.name} (${c.domain}, until ${c.expires})`).join("; ") : "none"}`);
  if (reload) md.push(`- Text with numbers that changed after a reload: ${r.changedAfterReload.length ? r.changedAfterReload.map(l => "“" + l + "”").join(", ") : "none"}`);
  md.push("");
}
await writeFile(join(out, "capture_log.md"), md.join("\n"));
console.log(`\nDone. Evidence and capture_log.md are in ${out}/`);
