import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const pages = ["/", "/work", "/about", "/experience", "/research", "/resume", "/contact", "/work/codeatlas", "/work/vensora", "/work/warehouse-robot-scheduler", "/work/enterprise-knowledge-assistant"];

test.beforeEach(async ({ context }) => {
  await context.addInitScript(() => sessionStorage.setItem("intro-seen", "1"));
});

for (const path of pages) {
  test(`renders ${path} without errors or overflow`, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    const res = await page.goto(path);
    expect(res?.status()).toBe(200);
    await expect(page.locator("h1").first()).toBeAttached();
    await page.waitForTimeout(800);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
    expect(errors).toEqual([]);
  });

  test(`axe: ${path} has no serious violations`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(path);
    await page.waitForTimeout(600);
    const r = await new AxeBuilder({ page: page as never }).withTags(["wcag2a", "wcag2aa"]).analyze();
    const serious = r.violations.filter((v) => v.impact === "serious" || v.impact === "critical");
    expect(serious.map((v) => `${v.id}: ${v.nodes.length} — ${v.nodes[0]?.target}`)).toEqual([]);
  });
}

test("unknown route returns 404 page", async ({ page }) => {
  const res = await page.goto("/work/does-not-exist");
  expect(res?.status()).toBe(404);
  await expect(page.getByText("file not found")).toBeVisible();
});

test("start menu opens and closes with Escape (mobile) / tabs visible (desktop)", async ({ page, isMobile }) => {
  await page.goto("/");
  if (!isMobile) {
    await expect(page.getByRole("navigation", { name: "Main" }).getByRole("link", { name: /Work/ })).toBeVisible();
    return;
  }
  await page.locator("button[aria-controls=site-menu]").click({ force: true });
  await expect(page.locator("button[aria-controls=site-menu]")).toHaveAttribute("aria-expanded", "true");
  await page.keyboard.press("Escape");
  await expect(page.locator("button[aria-controls=site-menu]")).toHaveAttribute("aria-expanded", "false");
});

test("work filter narrows the list", async ({ page }) => {
  await page.goto("/work");
  await page.getByRole("button", { name: /^Embedded/ }).click();
  await expect(page.locator("main ol > li")).toHaveCount(4);
});

test("SQL guard demo rejects writes", async ({ page }) => {
  await page.goto("/work/enterprise-knowledge-assistant");
  const box = page.locator("#sqlbox");
  await box.scrollIntoViewIfNeeded();
  await box.fill("DELETE FROM olist_orders");
  await expect(page.getByText("Only SELECT/WITH queries are allowed")).toBeVisible();
});

test("internal links resolve", async ({ page, request }) => {
  const seen = new Set<string>();
  for (const p of pages) {
    await page.goto(p);
    for (const href of await page.$$eval("a[href^='/']", (as) => as.map((a) => a.getAttribute("href")!))) seen.add(href.split("#")[0]);
  }
  for (const href of seen) expect((await request.get(href)).status(), href).toBe(200);
});
