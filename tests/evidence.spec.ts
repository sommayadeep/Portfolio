import { test, expect } from "@playwright/test";
import { studies } from "../lib/studies";
test("structured content and evidence", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("h1")).toHaveText("Sommayadeep Saha");
  await expect(
    page.locator('a[href$="#contact"]').filter({ hasText: "Hire Me" }),
  ).toHaveCount(2);
  for (const name of ["GitHub", "LinkedIn", "Email"])
    await expect(
      page.locator('a[aria-label="' + name + '"] svg'),
    ).toBeVisible();
  const schema = async () =>
    JSON.parse(
      (await page
        .locator('script[type="application/ld+json"]')
        .first()
        .textContent())!,
    );
  expect(
    (await schema())["@graph"].map((x: Record<string, string>) => x["@type"]),
  ).toEqual(["Person", "WebSite"]);
  await expect(page.locator("#experience li")).toHaveCount(6);
  await expect(page.locator("#skills .row")).toHaveCount(7);
  await expect(page.getByText(/Fourth place/)).toBeVisible();
  for (const s of studies) {
    await page.goto("/projects/" + s.slug);
    expect((await schema()).codeRepository).toContain("/" + s.repo);
    await expect(page.locator(".flow li")).toHaveText(s.flow);
    await expect(page.locator('meta[property="og:title"]')).toHaveAttribute(
      "content",
      new RegExp(s.title),
    );
  }
  await page.goto("/research");
  await expect(page.locator("table")).toHaveCount(2);
  await expect(page.getByText("15.6636")).toBeVisible();
});
test("directory language, technology, demo and star order", async ({
  page,
}) => {
  await page.goto("/projects");
  await page.locator("select").nth(1).selectOption("TypeScript");
  await page.locator("select").nth(2).selectOption("Next.js");
  await page.getByRole("checkbox").first().check();
  await expect(page.getByRole("heading", { name: "RoleYukti" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "TRUSTORA" })).toHaveCount(0);
  await page.getByText("Clear filters").click();
  await page.locator("select").last().selectOption("Stars");
  const data = await (await page.request.get("/api/github")).json();
  const highest = data.repositories.sort(
    (a: { stars: number }, b: { stars: number }) => b.stars - a.stars,
  )[0];
  await expect(page.locator("article h3").first()).toHaveText(highest.title);
});
