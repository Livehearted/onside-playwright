import { type Locator, type Page } from "@playwright/test";
import * as allure from "allure-js-commons";
import { throwIfCloudflareChallenge } from "../../../../utils/cloudflare-challenge";

export type InternalNavigationItem = "Home" | "Store";
export type ExternalNavigationItem = "Dev" | "Docs";
export type LanguageCode = "EN" | "ES" | "FR";

const navigationItemNames: Record<InternalNavigationItem | ExternalNavigationItem, RegExp> = {
  Home: /^\/\s*HOME$/i,
  Store: /^\/\s*STORE$/i,
  Dev: /^\/\s*(?:DEV|DEVELOPERS)$/i,
  Docs: /^\/\s*DOCS$/i
};

const languageItemNames: Record<LanguageCode, RegExp> = {
  EN: /^English English$/i,
  ES: /^Español Spanish$/i,
  FR: /^Français French$/i
};

export class HeaderComponent {
  constructor(private readonly page: Page) {}

  private navigationItem(item: InternalNavigationItem | ExternalNavigationItem): Locator {
    return this.page
      .getByRole("navigation")
      .getByRole("link", { name: navigationItemNames[item] });
  }

  private async ensureApplicationIsAvailable(): Promise<void> {
    await throwIfCloudflareChallenge(this.page);
  }

  async hoverNavigationItem(item: InternalNavigationItem | ExternalNavigationItem): Promise<void> {
    await allure.step(`Hover over the ${item} header item`, async () => {
      await this.ensureApplicationIsAvailable();
      await this.navigationItem(item).hover();
    });
  }

  async openNavigationItem(item: InternalNavigationItem): Promise<void> {
    await allure.step(`Open the ${item} section in the current tab`, async () => {
      await this.ensureApplicationIsAvailable();
      await this.navigationItem(item).click();
    });
  }

  async openExternalNavigationItem(item: ExternalNavigationItem): Promise<Page> {
    return await allure.step(`Open the ${item} resource in a new tab`, async () => {
      await this.ensureApplicationIsAvailable();
      const [resourcePage] = await Promise.all([
        this.page.context().waitForEvent("page"),
        this.navigationItem(item).click()
      ]);

      return resourcePage;
    });
  }

  async closeExternalPage(resourcePage: Page): Promise<void> {
    await allure.step("Close the external resource and return to the landing page", async () => {
      await resourcePage.close();
      await this.page.bringToFront();
    });
  }

  async openLanguageMenu(currentLanguage: LanguageCode): Promise<void> {
    await allure.step(`Open the ${currentLanguage} language menu`, async () => {
      await this.ensureApplicationIsAvailable();
      await this.page
        .getByRole("banner")
        .getByRole("button", { name: currentLanguage, exact: true })
        .filter({ visible: true })
        .click();
    });
  }

  async selectLanguage(language: LanguageCode): Promise<void> {
    await allure.step(`Select the ${language} language`, async () => {
      await this.ensureApplicationIsAvailable();
      await this.page
        .getByRole("menuitem", { name: languageItemNames[language] })
        .filter({ visible: true })
        .click();
      await throwIfCloudflareChallenge(this.page);
    });
  }
}
