import { expect, test, type Locator } from "@playwright/test";

function poseOpacity(badge: Locator) {
  return badge.evaluate((el) => getComputedStyle(el, "::after").opacity);
}

test("the course guide and pen respond to hover and keyboard without changing the destination", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/courses");
  await expect(page.getByRole("heading", { level: 1 })).toHaveAccessibleName("What you will learn, course by course.");
  const first = page.getByRole("article", { name: "Finance Foundations" });
  const second = page.getByRole("article", { name: "Investment Foundations" });
  const badge = first.locator('span[aria-hidden="true"]').first();
  const bond = page.getByRole("link", { name: "Fixed-Income Securities" });
  const ink = first.locator("li").filter({ has: bond }).locator("svg");
  await expect(first.locator("li")).toHaveCount(9);
  await expect(second.locator("li")).toHaveCount(13);
  await page.mouse.move(2, 2);
  await expect.poll(() => poseOpacity(badge)).toBe("0");
  const bounds = await badge.boundingBox();
  await bond.hover();
  await expect.poll(() => poseOpacity(badge)).toBe("1");
  await expect(ink).toHaveCSS("stroke-dashoffset", "0px");
  expect(await badge.boundingBox()).toEqual(bounds);
  await page.mouse.move(2, 2);
  await expect.poll(() => poseOpacity(badge)).toBe("0");
  await first.getByRole("link", { name: "Present Value Relations" }).focus();
  await page.keyboard.press("Tab");
  await expect(bond).toBeFocused();
  await expect.poll(() => poseOpacity(badge)).toBe("1");
  await expect(ink).toHaveCSS("stroke-dashoffset", "0px");
  await expect(bond).toHaveAttribute("href", "/courses/finance-foundations#module-3");
  await expect(page.getByRole("link", { name: "Open Studio", exact: true }).last()).toHaveAttribute("href", "/studio");
});

test.describe("touchscreen course index", () => {
  test.use({ hasTouch: true, isMobile: true, viewport: { width: 390, height: 844 } });

  test("each badge greets the reader just once and gives the number back", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.goto("/courses");
    const cards = page.locator("article");
    const first = cards.first().locator("[data-peek]");
    await expect(first).toHaveCount(1);
    await expect(first).toHaveCount(0);
    await cards.last().locator("h2").scrollIntoViewIfNeeded();
    await expect(cards.last().locator("[data-peek]")).toHaveCount(1);
    await expect(page.locator("[data-peek]")).toHaveCount(0);
    await page.evaluate(() => window.scrollTo(0, 0));
    await expect(cards.first().locator("h2")).toBeInViewport();
    await expect.poll(() => poseOpacity(cards.first().locator('span[aria-hidden="true"]').first())).toBe("0");
  });

  test("reduced motion keeps the numbers still", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/courses");
    await page.locator("article").last().locator("h2").scrollIntoViewIfNeeded();
    await expect(page.locator("[data-peek]")).toHaveCount(0);
    expect(await page.locator("main").evaluate((main) => main.getAnimations({ subtree: true }).length)).toBe(0);
    await expect(page.getByRole("link", { name: "Start mission 1" })).toHaveAttribute("href", /^\/lessons\//);
  });
});
