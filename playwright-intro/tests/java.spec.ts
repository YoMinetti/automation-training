import { test, expect } from "@playwright/test";
import { HomePage } from "../pages/home-page";
import { DocsPage } from "../pages/docs-page";

test("Verificar documentación de Java", async ({ page }) => {
  const homePage = new HomePage(page);
  const docsPage = new DocsPage(page);

  await test.step("Abrir la documentación de Playwright", async () => {
    await homePage.goto();
    await homePage.clickGetStarted();
    await expect(page).toHaveURL("https://playwright.dev/docs/intro");
  });

  await test.step("Seleccionar Java", async () => {
    await docsPage.selectJava();
  });

  await test.step("Verificar la documentación de Java", async () => {
    await expect(page).toHaveURL("https://playwright.dev/java/docs/intro");
    await expect(docsPage.installationText).not.toBeVisible();
    await expect(docsPage.javaDescription).toBeVisible();
  });
});
