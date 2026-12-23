import { test, expect } from "@playwright/test";

test("completar el primer ejercicio", async ({ page }) => {
  await page.setContent('<label><input type="checkbox"> Capítulo 1</label>');

  const ejercicio = page.getByRole("checkbox", {
    name: "Capítulo 1",
  });

  await expect(ejercicio).not.toBeChecked();

  await ejercicio.check();
  await expect(ejercicio).toBeChecked();

  await ejercicio.uncheck();
  await expect(ejercicio).not.toBeChecked();
});
