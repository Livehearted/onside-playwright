import { test as base } from "@playwright/test";
import { LandingPage } from "../pages/landing-page/landing.page";

type LandingFixtures = {
  landingPage: LandingPage;
};

export const test = base.extend<LandingFixtures>({
  landingPage: async ({ page }, use) => {
    await use(new LandingPage(page));
  }
});
