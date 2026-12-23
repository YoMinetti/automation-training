import { test, expect } from "@playwright/test";

test("ACME - comparar el inicio de sesión con la referencia", async ({ page }) => {
  const path = process.env.ACME_LOCAL_VERSION === "v2" ? "/index_v2.html" : "/";
  await page.goto("https://demo.applitools.com" + path);
  await expect(page.locator("#log-in")).toBeVisible();
  await page.evaluate(() => document.fonts.ready.then(() => true));
  await expect(page).toHaveScreenshot("login.png", { fullPage: true });
});
