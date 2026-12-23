import { type Page, type Locator } from "@playwright/test";

export class DocsPage {
  readonly page: Page;
  readonly languageMenu: Locator;
  readonly javaLink: Locator;
  readonly installationText: Locator;
  readonly javaDescription: Locator;

  constructor(page: Page) {
    this.page = page;

    const menu = page.getByRole("navigation", {
      name: "Main",
    });

    this.languageMenu = menu.getByRole("button", {
      name: "Node.js",
    });

    this.javaLink = menu.getByRole("link", {
      name: "Java",
      exact: true,
    });

    this.installationText = page.getByText("Installing Playwright", {
      exact: true,
    });

    this.javaDescription = page.getByText(
      "Playwright is distributed as a set of Maven modules",
    );
  }

  async selectJava() {
    await this.languageMenu.hover();
    await this.javaLink.click();
  }
}
