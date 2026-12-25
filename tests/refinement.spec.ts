import { test, expect } from "@playwright/test";
test("intro, controls and scroll position", async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
  const track = page.locator(".slider-viewport");
  for (const [width, height] of [
    [320, 568],
    [375, 667],
    [390, 844],
    [430, 932],
    [768, 1024],
    [1024, 768],
    [1280, 720],
    [1366, 768],
    [1440, 900],
    [1920, 1080],
  ]) {
    await page.setViewportSize({ width, height });
    await page.evaluate(() => window.scrollTo(0, 0));
    const [bottom, start, overflow] = await page.evaluate(() => [
      document.querySelector(".stats")!.getBoundingClientRect().bottom,
      document.querySelector("#experience")!.getBoundingClientRect().top,
      document.documentElement.scrollWidth - innerWidth,
    ]);
    console.log(width, bottom, start, overflow);
    expect.soft(overflow).toBe(0);
    if (width >= 1024) {
      expect.soft(bottom).toBeLessThanOrEqual(height);
      expect.soft(start).toBeGreaterThanOrEqual(height - 1);
    }
    expect
      .soft(
        await page
          .locator(".button,.repository-card,.project-actions")
          .evaluateAll((els) =>
            els
              .filter(
                (e) =>
                  e.scrollWidth > e.clientWidth + 1 ||
                  e.scrollHeight > e.clientHeight + 1,
              )
              .map((e) => e.className),
          ),
      )
      .toEqual([]);
    if ([390, 1440].includes(width)) {
      await page.locator(".featured img").evaluateAll((images) =>
        Promise.all(
          images.map((img) => {
            const shot = img as HTMLImageElement;
            shot.loading = "eager";
            return shot.decode();
          }),
        ),
      );
      await page.screenshot({ path: "reports/intro-" + width + ".png" });
      await page
        .locator("#all-projects")
        .screenshot({ path: "reports/slider-" + width + ".png" });
      await page.locator("#projects").screenshot({
        style: "header{position:relative!important}",
        path: "reports/work-" + width + ".png",
      });
    }
  }
  await track.focus();
  await page.keyboard.press("ArrowRight");
  await expect(page.locator(".slider-progress")).toContainText("Showing 2–5");
  await page.setViewportSize({ width: 390, height: 844 });
  await track.evaluate((e) => (e.scrollLeft = e.scrollWidth));
  await expect(page.getByLabel("Next projects")).toBeDisabled();
  await page.getByLabel("Previous projects").click();
  await expect(page.getByLabel("Next projects")).toBeEnabled();
  await page.locator("#toggle").click();
  await page.locator("nav a").first().click();
  await expect(page.locator("nav")).toBeHidden();
  await expect(page.locator("#experience")).toBeInViewport();
});

test("touch swipe advances progress", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const track = page.locator(".slider-viewport");
  await track.evaluate((e) => e.scrollIntoView({ block: "center" }));
  const cdp = await page.context().newCDPSession(page);
  await cdp.send("Emulation.setTouchEmulationEnabled", { enabled: true });
  for (let x = 310; x >= 50; x -= 20) {
    await cdp.send("Input.dispatchTouchEvent", {
      type: x === 310 ? "touchStart" : "touchMove",
      touchPoints: [{ x, y: 420 }],
    });
  }
  await cdp.send("Input.dispatchTouchEvent", {
    type: "touchEnd",
    touchPoints: [],
  });
  await expect(page.getByLabel("Previous projects")).toBeEnabled();
  await expect(page.locator(".slider-progress")).not.toContainText(
    "Showing 1–",
  );
});
