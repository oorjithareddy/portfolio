import { chromium } from "@playwright/test";
const [,, path="/", out="a", w="1440", h="900", scrollY="0", wait="3500", flags=""] = process.argv;
const browser = await chromium.launch({ args: ["--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist","--no-proxy-server"] });
const ctx = await browser.newContext({ viewport: { width: +w, height: +h }, reducedMotion: flags.includes("reduce") ? "reduce" : "no-preference" });
const page = await ctx.newPage();
const errs = [];
page.on("console", m => { if (m.type()==="error"||m.type()==="warning") errs.push(m.type()+": "+m.text()); });
page.on("pageerror", e => errs.push("pageerror: "+e.message));
if (flags.includes("skipintro")) await page.addInitScript(() => sessionStorage.setItem("intro-seen","1"));
await page.goto("http://localhost:3100"+path, { waitUntil: "load" });
await page.waitForTimeout(+wait);
if (+scrollY) { await page.mouse.wheel(0, +scrollY); await page.waitForTimeout(2500); }
if (flags.includes("hover")) { await page.mouse.move(900, 400); await page.waitForTimeout(800); }
await page.screenshot({ path: `/home/claude/shots/${out}.png`, fullPage: flags.includes("full") });
console.log(errs.join("\n") || "no console errors");
await browser.close();
