import { expect, test } from "@playwright/test";

test("the studio dial previews a section, then returns to the active one", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/studio");
  const selector = page.locator(".studio-index .studio-selector:visible");
  const desk = page.getByRole("navigation", { name: "Studio sections" });
  await expect(page.getByRole("region", { name: "Your portfolio, taking shape" })).toBeVisible();
  await expect(selector).toHaveAttribute("data-position", "0");
  await desk.getByRole("link", { name: "Portfolio" }).hover();
  await expect(selector).toHaveAttribute("data-position", "4");
  await page.mouse.move(1, 1);
  await expect(selector).toHaveAttribute("data-position", "0");
  await desk.getByRole("link", { name: "Goals" }).focus();
  await expect(selector).toHaveAttribute("data-position", "1");
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/studio\/goals$/);
  await expect(selector).toHaveAttribute("data-position", "1");
});

test("one clue turns one band and a reload restores the same coin", async ({ page }) => {
  await page.goto("/daily/1");
  const medal = page.locator(".clue-medal");
  await expect(medal).toHaveAttribute("data-painted", "");
  await expect(medal).toHaveAttribute("data-shown", "1");
  await page.getByRole("button", { name: "Show the next clue" }).click();
  await expect(medal).toHaveAttribute("data-shown", "2");
  await page.reload();
  await expect(medal).toHaveAttribute("data-shown", "2");
  await expect(page.getByText("2 of 6 clues showing")).toBeVisible();
});

test("still life mode keeps the portfolio and report visible without loading motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const path of ["/studio", "/studio/filings"]) {
    await page.goto(path);
    const object = page.locator(".studio-object");
    await expect(object).toBeVisible();
    await expect(object).toHaveCSS("background-image", /\.webp/);
    await expect(object.locator("video")).not.toHaveAttribute("src");
  }
});
