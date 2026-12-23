import { test, expect } from "@playwright/test";
import { Eyes, Target } from "@applitools/eyes-playwright";

const preview = process.env.ACME_MODE === "preview";
const variant = process.env.ACME_MODE === "v2";

test("ACME - acceso y panel principal", async ({ page }) => {
  test.skip(!preview && !process.env.APPLITOOLS_API_KEY?.trim(), "Falta APPLITOOLS_API_KEY en .env");
  const eyes = preview ? undefined : new Eyes();
  try {
    await eyes?.open(page, "ACME - Curso Playwright", "Acceso y panel principal");
    await page.goto(variant ? "https://demo.applitools.com/index_v2.html" : "https://demo.applitools.com/");
    await expect(page.locator("#log-in")).toBeVisible();
    await eyes?.check("Inicio de sesión", Target.window().fully());

    await page.locator("#username").fill("demo");
    await page.locator("#password").fill("demo");
    await page.locator("#log-in").click();
    await expect(page).toHaveURL(/\/app(?:_v2)?\.html/);
    await expect(page.getByText("Recent Transactions", { exact: true })).toBeVisible();
    await eyes?.check("Panel principal", Target.window().fully());
    await eyes?.close();
  } finally {
    await eyes?.abortIfNotClosed();
  }
});
