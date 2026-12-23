import { test, expect } from "@playwright/test";

test.describe("Práctica de Hooks", () => {
  test.beforeAll(async () => {
    console.log("1 - Inicio del grupo de pruebas");
  });

  test.beforeEach(async ({ page }) => {
    console.log("2 - Preparando la prueba");

    await page.setContent('<label><input type="checkbox"> Capítulo 3</label>');
  });

  test("Validar estado inicial", async ({ page }) => {
    console.log("3 - Ejecutando primera prueba");

    const checkbox = page.getByRole("checkbox");

    await expect(checkbox).not.toBeChecked();
  });

  test("Marcar la casilla", async ({ page }) => {
    console.log("3 - Ejecutando segunda prueba");

    const checkbox = page.getByRole("checkbox");

    await checkbox.check();
    await expect(checkbox).toBeChecked();
  });

  test.afterEach(async () => {
    console.log("4 - Finalizando la prueba");
  });

  test.afterAll(async () => {
    console.log("5 - Fin del grupo de pruebas");
  });
});
