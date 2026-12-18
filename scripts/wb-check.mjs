import { chromium, devices } from "@playwright/test";
const B = "http://localhost:3100";
const browser = await chromium.launch({ args: ["--use-angle=swiftshader","--enable-unsafe-swiftshader","--no-proxy-server"] });
const errs = [];
const S = (p, n) => p.screenshot({ path: `/home/claude/shots/${n}.png` });
// desktop interactions
{
  const page = await (await browser.newContext({ viewport: { width: 1440, height: 900 } })).newPage();
  page.on("pageerror", e => errs.push(e.message));
  await page.goto(B + "/contact"); await page.waitForTimeout(1200);
  await page.getByRole("button", { name: /Write a postcard/ }).click(); await page.waitForTimeout(1600); await S(page, "i-postcard");
  await page.goto(B + "/"); await page.waitForTimeout(3500);
  await page.getByRole("button", { name: "wave at Bit" }).click(); await page.waitForTimeout(500); await S(page, "i-wave");
  await page.keyboard.press("p"); await page.waitForTimeout(600); await S(page, "i-8bit");
  await page.keyboard.press("p");
  await page.getByRole("navigation", { name: "Main" }).getByRole("link", { name: /Research/ }).click(); await page.waitForTimeout(450); await S(page, "i-transition");
  await page.waitForTimeout(1800); console.log("after nav:", page.url());
}
// tablet + mobile
for (const [name, opts] of [["t", devices["iPad Mini"]], ["m", devices["iPhone 13"]]]) {
  const page = await (await browser.newContext(opts)).newPage();
  page.on("pageerror", e => errs.push(e.message));
  for (const [p, n] of [["/", "home"], ["/work", "work"], ["/work/codeatlas", "cs"], ["/about", "about"], ["/contact", "contact"]]) {
    await page.goto(B + p); await page.waitForTimeout(2600); await S(page, `${name}-${n}`);
  }
  if (name === "m") { await page.goto(B + "/"); await page.waitForTimeout(1500);
    const b = await page.locator("button[aria-controls=site-menu]").boundingBox(); await page.touchscreen.tap(b.x + b.width/2, b.y + b.height/2); await page.waitForTimeout(1200); await S(page, "m-menu"); }
  const over = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth); console.log(name, "overflow", over);
}
console.log("errors:", errs);
await browser.close();
