import { test, expect } from "@playwright/test";
import { TodoPage } from "../pages/todo-page";

test.describe("Gestión de tareas", () => {
  let todo: TodoPage;

  test.beforeEach(async ({ page }) => {
    todo = new TodoPage(page);
    await todo.goto();
  });

  test("Agregar una nueva tarea", async () => {
    const nombreTarea = "Aprender Playwright";

    await test.step("Arrange - Verificar estado inicial", async () => {
      await expect(todo.nuevaTarea).toBeVisible();
      await expect(todo.nuevaTarea).toHaveValue("");
    });

    await test.step("Act - Crear una nueva tarea", async () => {
      await todo.agregarTarea(nombreTarea);
    });

    await test.step("Assert - Verificar tarea creada", async () => {
      await expect(todo.tituloTarea).toHaveText([nombreTarea]);
      await expect(todo.nuevaTarea).toHaveValue("");
    });
  });

  test("Completar una tarea", async () => {
    const nombreTarea = "Estudiar automatización";

    await test.step("Arrange - Crear una tarea", async () => {
      await todo.agregarTarea(nombreTarea);
      await expect(todo.checkbox).not.toBeChecked();
    });

    await test.step("Act - Completar la tarea", async () => {
      await todo.completarTarea();
    });

    await test.step("Assert - Verificar tarea completada", async () => {
      await expect(todo.checkbox).toBeChecked();
      await expect(todo.itemTarea).toHaveClass(/completed/);
    });
  });
});
