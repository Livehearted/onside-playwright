import { type Page } from "@playwright/test";
import * as allure from "allure-js-commons";
import { throwIfCloudflareChallenge } from "../../utils/cloudflare-challenge";
import { HeaderComponent } from "./components/header/header.component";

export class LandingPage {
  readonly header: HeaderComponent;

  constructor(private readonly page: Page) {
    this.header = new HeaderComponent(page);
  }

  async open(): Promise<void> {
    await allure.step("Open the Onside landing page", async () => {
      await this.page.goto("/");
      await throwIfCloudflareChallenge(this.page);
    });
  }


  async reload(): Promise<void> {
    await allure.step("Reload the Onside landing page", async () => {
      try {
        await this.page.reload();
      } catch (error) {
        await this.page.waitForTimeout(500).catch(() => undefined); // Ignore errors from waitForTimeout
        await throwIfCloudflareChallenge(this.page); // Check for Cloudflare challenge after reload
        throw error;
      }
      await throwIfCloudflareChallenge(this.page);
    });
  }
}
