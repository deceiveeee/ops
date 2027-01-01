import { test, expect, type Page } from "@playwright/test";

async function markFirstComplete(page: Page) {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/courses");
  await page.locator('a[href="/courses/finance-foundations"]').filter({ hasText: /Finance Foundations/i }).first().click();
  await page.locator("#module-3 > summary").click();
  await page.locator("#module-3").getByRole("link", { name: /Bond Markets.*Discount Bonds/i }).click();

  const quiz = page.locator(".ops-interactive-frame").filter({ hasText: "Lesson 3.1 mastery check" });
  const answer = (name: RegExp) => quiz.getByRole("button", { name }).click();
  const completed = () => page.evaluate(() => {
    const flags = JSON.parse(localStorage.getItem("ops-m3-completion-v1") ?? "{}");
    return Boolean(flags["fixed-income-bond-markets-cash-flows-discount-bonds"]);
  });

  for (const choice of [/Common stock/, /^\$50$/, /^Liquidity risk$/, /^Above$/, /A type of stock/]) {
    await answer(choice);
  }
  await answer(/^Check answers$/);
  await expect(quiz).toContainText("0/5 correct");
  expect(await completed()).toBe(false);
  await answer(/^Retry$/);

  for (const choice of [
    /^Pays/, /^Treasury bill/, /^A bond with/, /^\$1,050$/, /^Credit risk$/, /^Below$/, /^Separate Treasury/,
  ]) {
    await answer(choice);
  }
  await answer(/^Check answers$/);
  await expect(quiz).toContainText("5/5 correct");
  await expect.poll(completed).toBe(true);
}

test("guest completion is stored locally only", async ({ page }) => {
  await markFirstComplete(page);
  await page.reload();
  const stored = await page.evaluate(() => localStorage.getItem("ops-m3-completion-v1"));
  expect(stored).toContain("fixed-income-bond-markets-cash-flows-discount-bonds");
});

test("signing in merges local progress into the cloud", async ({ page }) => {
  test.skip(!process.env.E2E_SUPABASE_URL, "no E2E Supabase project configured");
  await markFirstComplete(page);
  await page.goto("/login");
  await page.getByLabel("Email").fill(process.env.E2E_USER_EMAIL ?? "e2e@ops.test");
  await page.getByLabel("Password").fill(process.env.E2E_USER_PASSWORD ?? "password123");
  await page.getByRole("button", { name: /sign in/i }).click();
  await page.waitForURL(/\/(courses)?$/);
  await expect(page.getByText("Synced")).toBeVisible();
  const cloudHas = await page.evaluate(async () => {
    const res = await fetch("/api/progress-debug");
    return (await res.json()).cloudHasFixedIncome as boolean;
  });
  expect(cloudHas).toBe(true);
});
