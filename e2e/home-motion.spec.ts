import { test, expect } from "@playwright/test";

test("the cinema preview traces the rate once and leaves the exact observations in place", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/cinema");
  const graphic = page.locator(".rate-history-graphic");
  await expect(graphic).toHaveAttribute("data-pending", "");
  const chart = page.locator(".rate-history-line");
  await graphic.scrollIntoViewIfNeeded();
  await expect(graphic).toHaveAttribute("data-arrived", "");
  await expect(graphic.locator(":scope > span[aria-hidden]")).toHaveCount(1);
  await expect(page.locator(".rate-history-milestones dd")).toHaveText(["0.08%", "5.33%", "4.48%"]);
  await expect(graphic.locator(":scope > span[aria-hidden]")).toHaveCount(0);
  await expect(chart).toHaveCSS("clip-path", "none");
  await page.locator("#home-title").scrollIntoViewIfNeeded();
  await graphic.scrollIntoViewIfNeeded();
  expect(await chart.evaluate((line) => line.getAnimations().length)).toBe(0);
  const entry = page.locator('section[aria-labelledby="contents-title"] a').first();
  await entry.focus();
  await expect(entry).toBeFocused();
  await expect(entry).toHaveAttribute("href", "/courses/finance-foundations");
  await expect(entry.getByText("Finance Foundations", { exact: true })).toBeVisible();
});

test("a reduced-motion cinema preview shows the complete static chart and directory", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/cinema");
  await expect(page.locator("[data-greeting]")).toHaveAttribute("data-greeting", "ready");
  const home = page.locator("[data-home-motion]");
  await page.locator(".rate-history-graphic").scrollIntoViewIfNeeded();
  await expect(page.locator(".rate-history-line")).toHaveCSS("clip-path", "none");
  await expect(page.locator(".rate-history-point")).toHaveCount(3);
  await page.locator("#contents-title").scrollIntoViewIfNeeded();
  await expect(home.locator("[data-arrived], [data-pending]")).toHaveCount(0);
  expect(await home.evaluate((el) => el.getAnimations({ subtree: true }).length)).toBe(0);
  await expect(home.locator('section[aria-labelledby="contents-title"] a')).toHaveCount(4);
});

test("the play button responds to keyboard focus and reduced motion", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/#explore");
  const spread = page.locator("#explore");
  const play = spread.getByRole("link", { name: "Play the daily puzzle" });
  await expect(spread.locator("[data-next-line]")).toHaveAttribute("data-next-line", "ready");
  await play.focus();
  await expect(play).toBeFocused();
  expect(await spread.evaluate((node) => node.getAnimations({ subtree: true }).length)).toBe(0);
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/daily$/);
  await expect(page.getByRole("heading", { name: "Which company is this?" })).toBeVisible();
});

test("the books open and the Studio disc assembles on scroll in either direction", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  const first = page.getByRole("link", { name: "Finance Foundations", exact: true });
  const second = page.getByRole("link", { name: "Investment Foundations", exact: true });
  const disc = page.locator("#studio video");
  const move = (section: string, fraction: number) => page.locator(section).evaluate((node, offset) => {
    window.scrollBy({ top: node.getBoundingClientRect().top - offset * window.innerHeight, behavior: "instant" });
  }, fraction);
  const distance = async () => {
    const left = await first.boundingBox();
    const right = await second.boundingBox();
    return right!.x - left!.x;
  };
  const time = () => disc.evaluate((video: HTMLVideoElement) => video.seeking ? -1 : video.currentTime);

  await expect(page.locator("[data-next-line]")).toHaveAttribute("data-next-line", "ready");
  await move("#explore", 0.55);
  await expect(disc).toHaveCSS("opacity", "1");
  const closed = await distance();
  await move("#explore", 0);
  await expect.poll(distance).toBeGreaterThan(closed + 100);
  await move("#studio", 0.3);
  await expect.poll(time).toBeGreaterThan(1);
  const middle = await time();
  expect(middle).toBeLessThan(2);
  expect(await disc.evaluate((video: HTMLVideoElement) => video.paused)).toBe(true);
  await move("#studio", 0);
  await expect(disc).toHaveCSS("opacity", "0");
  await expect.poll(time).toBeGreaterThan(middle);
  await move("#studio", 0.3);
  await expect(disc).toHaveCSS("opacity", "1");
  await expect.poll(time).toBeCloseTo(middle);
  await move("#explore", 0.55);
  await expect.poll(distance).toBeCloseTo(closed);
  await expect.poll(time).toBeCloseTo(0, 1);
});

test("reduced motion keeps the printed covers and assembled disc without loading the film", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/#explore");
  const disc = page.locator("#studio video");
  const first = page.getByRole("link", { name: "Finance Foundations", exact: true });
  const spread = page.locator("#explore");
  await expect(spread.locator("[data-next-line]")).toHaveAttribute("data-next-line", "ready");
  await expect(disc).not.toHaveAttribute("src");
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await expect(disc).toHaveCSS("opacity", "1");
  await page.evaluate(() => window.scrollBy({ top: -innerHeight * 0.4, behavior: "instant" }));
  await expect(first).not.toHaveCSS("rotate", "0deg");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(first).toHaveCSS("rotate", "none");
  await expect(disc).not.toHaveAttribute("src");
  await expect(disc).toHaveCSS("opacity", "0");
  expect(await spread.evaluate(node => node.getAnimations({ subtree: true }).length)).toBe(0);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
});

test("the annual report opens on scroll, stays open and closes on the way back", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  await expect(page.locator("[data-next-line]")).toHaveAttribute("data-next-line", "ready");

  const section = page.locator("#reports");
  const report = section.locator("video");
  const move = (fraction: number) => section.evaluate((node, offset) => {
    window.scrollBy({ top: node.getBoundingClientRect().top - innerHeight * offset, behavior: "instant" });
  }, fraction);
  const time = () => report.evaluate((video: HTMLVideoElement) => video.seeking ? -1 : video.currentTime);
  await expect(report).not.toHaveAttribute("src");
  await move(0.6);
  await expect(report).toHaveAttribute("src", /report-open\.mp4$/);
  await expect(report).toHaveCSS("opacity", "0");
  await move(0.3);
  await expect(report).toHaveCSS("opacity", "1");
  await expect.poll(time).toBeGreaterThan(1.5);
  const middle = await time();
  expect(middle).toBeLessThan(2.5);
  // A global max-width on video would shift the spine as the cover starts moving.
  const ratio = await report.evaluate(video => video.clientWidth / video.clientHeight);
  expect(ratio).toBeCloseTo(1.25, 2);
  await move(0);
  await expect.poll(time).toBeGreaterThan(3.9);
  await expect(report).toHaveAttribute("data-ready", "end");
  await expect(report).toHaveCSS("opacity", "1");
  expect(await report.evaluate((video: HTMLVideoElement) => video.paused)).toBe(true);
  await expect(section.getByRole("link", { name: "Find a company" })).toHaveAttribute("href", "/studio/filings");
  await move(0.3);
  await expect.poll(time).toBeCloseTo(middle);
  await expect(report).toHaveAttribute("data-ready", "moving");
  await move(0.6);
  await expect(report).toHaveCSS("opacity", "0");
  await expect.poll(time).toBeCloseTo(0, 1);
});

test("the report deep link respects motion preference changes on a narrow screen", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/#reports");
  await expect(page.locator("[data-next-line]")).toHaveAttribute("data-next-line", "ready");
  await expect(page.locator("#reports-title")).toBeInViewport();
  const report = page.locator("#reports video");
  await expect(report).not.toHaveAttribute("src");
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await expect(report).toHaveCSS("opacity", "1");
  await expect.poll(() => report.evaluate((video: HTMLVideoElement) => video.currentTime)).toBeGreaterThan(3.9);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(report).toHaveCSS("opacity", "0");
  await expect(page.locator("#explore video[src]")).toHaveCount(0);
});

test("the puzzle coin turns with the scroll and finishes before the footer", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1200 });
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const puzzle = page.locator("#puzzle");
  const coin = puzzle.locator("canvas");
  const move = (amount: number) => puzzle.evaluate(async (node, fraction) => {
    const { top, height } = node.getBoundingClientRect();
    window.scrollBy({ top: top - innerHeight + height * fraction, behavior: "instant" });
    await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
  }, amount);
  const pose = () => coin.evaluate((element: HTMLCanvasElement) => {
    const thumbnail = document.createElement("canvas");
    thumbnail.width = thumbnail.height = 32;
    thumbnail.getContext("2d")!.drawImage(element, 0, 0, 32, 32);
    return thumbnail.toDataURL();
  });

  await expect(page.locator("[data-next-line]")).toHaveAttribute("data-next-line", "ready");
  await expect(coin).toHaveAttribute("aria-hidden", "true");
  await expect(puzzle.getByRole("link")).toHaveCount(1);
  await move(0.45);
  await expect(coin).toHaveAttribute("data-painted", "");
  const start = await pose();
  await move(0.82);
  const midway = await pose();
  expect(midway).not.toEqual(start);
  await move(1.22);
  const complete = await pose();
  expect(complete).not.toEqual(midway);
  await move(2);
  expect(await pose()).toEqual(complete);
  await move(0.82);
  expect(await pose()).toEqual(midway);
  await move(0.45);
  expect(await pose()).toEqual(start);
});

test("the puzzle coin stays still for reduced motion and keeps the game link accessible", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/#puzzle");
  const puzzle = page.locator("#puzzle");
  const coin = puzzle.locator("canvas");
  await expect(page.locator("[data-next-line]")).toHaveAttribute("data-next-line", "ready");
  await expect(coin).not.toHaveAttribute("data-painted");
  await expect(coin).toHaveCSS("background-image", /puzzle-face\.webp/);
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await expect(coin).toHaveAttribute("data-painted", "");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(coin).not.toHaveAttribute("data-painted");
  const play = puzzle.getByRole("link", { name: "Play the daily puzzle" });
  await play.focus();
  await expect(play).toBeFocused();
  await expect(play).toHaveAttribute("href", "/daily");
  expect(await puzzle.evaluate(node => node.getAnimations({ subtree: true }).length)).toBe(0);
});
