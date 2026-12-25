import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { studies } from "../lib/studies";
test("public routes, navigation, access and layouts", async ({
  page,
  request,
}) => {
  const sitemap = await (await request.get("/sitemap.xml")).text();
  expect(sitemap).not.toContain("/admin");
  expect(await (await request.get("/robots.txt")).text()).toContain(
    "sitemap.xml",
  );
  for (const route of [
    "/",
    "/contact",
    "/research",
    "/projects",
    ...studies.map((s) => "/projects/" + s.slug),
    "/admin",
  ]) {
    expect((await page.goto(route))?.status()).toBe(200);
    if (route === "/admin") expect(page.url()).toContain("/login");
    else {
      expect(sitemap).toContain("https://deepsaha.vercel.app" + route);
      expect(
        new URL(
          (await page.locator("link[rel=canonical]").getAttribute("href"))!,
        ).href,
      ).toBe("https://deepsaha.vercel.app" + route);
    }
    await page.locator("h1").waitFor();
    for (const width of [320, 375, 390, 430, 768, 1024, 1440, 1920]) {
      await page.setViewportSize({ width, height: 900 });
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
        route + " " + width,
      ).toBeLessThanOrEqual(width);
      if (width === 390 || width === 1440) {
        await page.evaluate(async () => {
          await Promise.all(
            [...document.images].map((img) => {
              if (img.loading === "lazy") img.loading = "eager";
              return img.decode().catch(() => img.decode());
            }),
          );
        });
        if (route === "/")
          await page.screenshot({
            path: "reports/home-" + width + ".png",
            fullPage: true,
            style: "header{position:relative!important}",
          });
        const violations = (
          await new AxeBuilder({ page })
            .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
            .analyze()
        ).violations;
        expect
          .soft(
            violations.map((v) => [v.id, v.nodes[0].target]),
            route,
          )
          .toEqual([]);
      }
    }
  }
  for (const q of ["", "?download"]) {
    const pdf = await request.get("/resume" + q);
    expect((await pdf.body()).subarray(0, 5).toString()).toBe("%PDF-");
    expect(pdf.headers()["content-disposition"]).toContain(
      q ? "attachment" : "inline",
    );
  }
});
test("controls", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto("/");
  await page.getByRole("button", { name: "Menu" }).click();
  await page.locator("nav").getByText("Projects").click();
  await expect(page.locator("nav")).toBeHidden();
  await page.locator("header").getByText("Hire Me").click();
  await expect(page).toHaveURL(/#contact/);
  await page.getByText("Send enquiry").click();
  await expect(page.locator("#contact").getByRole("status")).toContainText(
    "Check",
  );
  await page.goto("/projects");
  await page.getByRole("searchbox").fill("roleyukti");
  await expect(page.locator("article")).toHaveCount(1);
  await page.getByRole("checkbox").last().check();
  await page.locator("select").first().selectOption("Blockchain");
  await expect(page.locator("article")).toHaveCount(0);
  await page.getByText("Clear filters").click();
  await expect(page.locator("article").nth(5)).toBeVisible();
});
