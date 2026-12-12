import { expect, test } from "@playwright/test";

const routes = [
  "/",
  "/stay/",
  "/about/",
  "/experiences/",
  "/dining/",
  "/getting-here/",
  "/plan-your-visit/",
  "/gallery/",
  "/contact/",
  "/wildlife-safety/",
  "/legal/terms/",
  "/book/",
  "/booking/",
  "/booking/confirmation/?ref=MDN-2026-DEMO01",
  "/demo/emails/",
  "/admin/",
  "/admin/login/",
  "/admin/bookings/",
  "/admin/settings/",
];

for (const width of [390, 1440] as const) {
  test.describe(`smoke @ ${width}`, () => {
    for (const path of routes) {
      test(`${path}`, async ({ page }) => {
        const errors: string[] = [];
        page.on("pageerror", (e) => errors.push(e.message));
        await page.setViewportSize({ width, height: width === 390 ? 844 : 900 });
        const res = await page.goto(path, { waitUntil: "domcontentloaded" });
        expect(res?.status() ?? 200, path).toBeLessThan(400);
        const overflow = await page.evaluate(() => ({
          scrollWidth: document.documentElement.scrollWidth,
          innerWidth: window.innerWidth,
        }));
        expect(overflow.scrollWidth, `${path} horizontal scroll`).toBeLessThanOrEqual(overflow.innerWidth + 1);
        expect(errors, `${path} console`).toEqual([]);
      });
    }
  });
}

test("hero booking bar visible @ 1280", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/", { waitUntil: "networkidle" });
  const bar = page.getByRole("form", { name: "Check availability" });
  await expect(bar).toBeVisible();
  await bar.scrollIntoViewIfNeeded();
  const btn = bar.getByRole("button", { name: /check availability/i });
  await expect(btn).toBeVisible();
});
