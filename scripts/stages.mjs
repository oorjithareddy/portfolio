import { chromium, devices } from "@playwright/test";
const browser = await chromium.launch({ args: ["--use-angle=swiftshader","--enable-unsafe-swiftshader","--no-proxy-server"] });
for (const [name, opts] of [["d", { viewport: { width: 1440, height: 900 } }], ["m", devices["iPhone 13"]]]) {
  const ctx = await browser.newContext(opts);
  await ctx.addInitScript(() => sessionStorage.setItem("intro-seen","1"));
  const page = await ctx.newPage();
  await page.goto("http://localhost:3100/", { waitUntil: "load" }); await page.waitForTimeout(2500);
  const h = await page.evaluate(() => document.querySelector("section[aria-label=Introduction]").offsetHeight - innerHeight);
  for (const [i, f] of (name === "d" ? [[1, 0.5], [2, 0.8], [3, 0.97]] : [[0, 0], [2, 0.8]])) {
    await page.evaluate(y => window.scrollTo(0, y), Math.round(h * f)); await page.waitForTimeout(3000);
    await page.screenshot({ path: `/home/claude/shots/st-${name}${i}.png` });
  }
}
await browser.close();
