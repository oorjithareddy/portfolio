import { chromium } from "@playwright/test";
const B = "http://localhost:3100";
const browser = await chromium.launch({ args: ["--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist","--no-proxy-server"] });
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
await ctx.addInitScript(() => sessionStorage.setItem("intro-seen","1"));
const page = await ctx.newPage();
const errs = [];
page.on("pageerror", e => errs.push("pageerror: "+e.message));
page.on("console", m => { if (m.type()==="error") errs.push(m.text()); });
const shot = (n) => page.screenshot({ path: `/home/claude/shots/${n}.png` });

await page.goto(B + "/", { waitUntil: "load" }); await page.waitForTimeout(2500);
// hero stages
const h = await page.evaluate(() => document.querySelector("section[aria-label=Introduction]").offsetHeight - innerHeight);
for (const [i, f] of [[1, 0.5], [2, 0.83], [3, 1]]) {
  await page.evaluate(y => window.scrollTo(0, y), Math.round(h * f));
  await page.waitForTimeout(3200); await shot(`stage${i}`);
}
// selected work pinned
await page.evaluate(() => window.scrollTo(0, document.querySelector("#sw-title").closest("section").offsetTop + 50));
await page.waitForTimeout(400);
await page.evaluate(() => window.scrollBy(0, 1400)); await page.waitForTimeout(2000); await shot("selected-work");
// menu
await page.evaluate(() => window.scrollTo(0, 0)); await page.waitForTimeout(500);
await page.click("button[aria-controls=site-menu]"); await page.waitForTimeout(1500);
await page.hover("#site-menu li:nth-child(2) a"); await page.waitForTimeout(250); await shot("menu");
const focused = await page.evaluate(() => document.activeElement?.textContent);
await page.keyboard.press("Escape"); await page.waitForTimeout(1200);
const menuHidden = await page.evaluate(() => getComputedStyle(document.querySelector("#site-menu")).visibility);
// curtain nav
await page.click("header nav >> text=Work"); await page.waitForTimeout(650); await shot("curtain");
await page.waitForTimeout(1500); const url1 = page.url();
// morph
await page.hover("main ol li:nth-child(3) a"); await page.waitForTimeout(1200);
await page.click("main ol li:nth-child(3) a"); await page.waitForTimeout(700); await shot("morph-mid");
await page.waitForTimeout(1500); await shot("morph-end"); const url2 = page.url();
const clones = await page.evaluate(() => document.querySelectorAll("body > [aria-hidden=true][data-morph]").length);
console.log(JSON.stringify({ focused, menuHidden, url1, url2, leftoverClones: clones, errs }, null, 1));
await browser.close();
