import { expect, test, type Page } from "@playwright/test";

async function openCase(page: Page, slug: string) {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/lessons/" + slug);
  const scene = page.locator("#field-case");
  await expect(scene).toBeVisible({ timeout: 30000 });
  // Next dev may replace the server-rendered lesson as the interactive chunk mounts.
  await page.evaluate(() => document.fonts.ready);
  await expect(async () => {
    const image = scene.locator("img");
    await image.evaluate(el => el.scrollIntoView({ block: "center", behavior: "instant" }));
    const mounted = await image.evaluate(async el => {
      if (!(el instanceof HTMLImageElement)) return false;
      await el.decode();
      await new Promise<void>(resolve => requestAnimationFrame(() => requestAnimationFrame(() => resolve())));
      return el.isConnected && el.naturalWidth > 0;
    });
    expect(mounted).toBe(true);
  }).toPass({ timeout: 15000 });
  await expect.poll(() => scene.locator("img").evaluate(image => image.getBoundingClientRect().height)).toBeGreaterThan(100);
  return scene;
}

test("Apple distinguishes owning from selling and accepts the cash flow calculation", async ({ page }) => {
  const scene = await openCase(page, "equity-valuation-case-lab");
  await scene.getByRole("button", { name: "Buyback proceeds" }).click();
  await expect(scene.locator("[aria-live]")).toContainText("Dividends.");
  await scene.getByRole("button", { name: "Dividends" }).click();
  await expect(scene.locator("[aria-live]")).toContainText("Yes.");
  const cash = page.getByLabel(/Subtract spending on property/);
  await cash.fill(String(145097 - 9041));
  await cash.press("Enter");
  await expect(cash).toBeDisabled();
  await expect(page.getByText(/Correct — the value is/).first()).toBeVisible();
});

test("Chipotle changes the shop valuation when the required return rises", async ({ page }) => {
  await openCase(page, "sensitivity-and-scenario-analysis");
  const value = page.locator("dl > div").filter({ hasText: "Net present value (NPV)" }).first().locator("dd");
  const initial = await value.innerText();
  await page.getByRole("slider", { name: "Annual return required for this risk" }).press("End");
  await expect(value).not.toHaveText(initial);
});

test("Microsoft connects the two statements on a phone", async ({ page }) => {
  await page.setViewportSize({width: 390, height: 844});
  const scene = await openCase(page, "if-4-1-the-three-financial-statements");
  await scene.getByRole("button", {name: "Revenue"}).click();
  await expect(scene.locator("[aria-live]")).toContainText("Yes.");
  await expect(scene.getByText("Read the report")).toHaveAttribute("href", /microsoft.com/);
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBe(0);
});
