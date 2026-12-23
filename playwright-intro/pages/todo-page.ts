import { type Page, type Locator } from "@playwright/test";

export class TodoPage {
  readonly page: Page;
  readonly nuevaTarea: Locator;
  readonly checkbox: Locator;
  readonly tituloTarea: Locator;
  readonly itemTarea: Locator;

  constructor(page: Page) {
    this.page = page;
    this.nuevaTarea = page.getByPlaceholder("What needs to be done?");
    this.itemTarea = page.getByTestId("todo-item");
    this.tituloTarea = this.itemTarea.getByTestId("todo-title");
    this.checkbox = this.itemTarea.getByRole("checkbox", { name: "Toggle Todo" });
  }

  async goto() {
    await this.page.goto("/todomvc/");
  }

  async agregarTarea(nombre: string) {
    await this.nuevaTarea.fill(nombre);
    await this.nuevaTarea.press("Enter");
  }

  async completarTarea() {
    await this.checkbox.check();
  }
}
