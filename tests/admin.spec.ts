import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
test("local Supabase fixture dashboard", async ({ page }) => {
  test.skip(process.env.PORTFOLIO_FIXTURE !== "1");
  await page.goto("/login");
  await page.getByLabel("Password").fill("fixture");
  await page.getByRole("button", { name: "Sign in" }).click();
  await expect(page.locator("h1")).toHaveText("Administration");
  await page
    .getByText(/Fixture Labs/)
    .first()
    .click();
  await page.getByText("RoleYukti", { exact: true }).first().click();
  for (const width of [320, 375, 390, 430, 768, 1024, 1440, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(width);
  }
  expect(
    (
      await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa"]).analyze()
    ).violations.map((x) => x.id),
  ).toEqual([]);
  await page.locator("input[name=seen]").check();
  await page.locator("details select[name=status]").selectOption("Reviewed");
  await page.getByRole("button", { name: "Save", exact: true }).click();
  await expect(page.getByText(/Fixture Labs.*Reviewed/)).toBeVisible();
  await page.reload();
  await page.waitForLoadState("networkidle");
  await page.locator("textarea[name=availability]").fill("Fixture status");
  await Promise.all([
    page.waitForResponse((r) => r.request().method() === "POST"),
    page.getByText("Update profile").click(),
  ]);
  await page.waitForLoadState("networkidle");
  await page.goto("/");
  await expect(page.getByText("Fixture status")).toBeVisible();
  await page.goto("/admin");
  const submit = async (name: string) => {
    await Promise.all([
      page.waitForResponse((r) => r.request().method() === "POST"),
      page.getByRole("button", { name, exact: true }).click(),
    ]);
    await page.waitForLoadState("networkidle");
  };
  await page
    .locator("input[type=file]")
    .setInputFiles("public/sommayadeep-CV.pdf");
  await submit("Replace résumé");
  expect(
    (
      await (
        await page.request.get("http://127.0.0.1:3188/rest/v1/resume_versions")
      ).json()
    )[0].pdf,
  ).toMatch(/^JVBER/);
  await page.reload();
  await page.locator("summary", { hasText: "RoleYukti" }).first().click();
  const project = page
    .locator("details")
    .filter({ has: page.locator("summary", { hasText: "RoleYukti" }) })
    .first();
  await project.locator("textarea[name=title]").fill("Fixture RoleYukti");
  await submit("Save project");
  await page.goto("/projects/roleyukti");
  await expect(page.locator("h1")).toHaveText("Fixture RoleYukti");
  await page.goto("/admin");
  await submit("Refresh GitHub");
  await page.reload();
  await page.getByText("Sign out").click();
  await expect(page).toHaveURL(/3126\/$/);
});
