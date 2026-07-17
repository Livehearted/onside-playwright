import * as allure from "allure-js-commons";
import { runtimeConfig } from "../../src/config/runtime.config";
import { test } from "../../src/fixtures/landing.fixture";

test("Scenario 3: switch and preserve the landing page language", async ({ landingPage }) => {
  await allure.parentSuite("Landing page");
  await allure.suite("Localization");
  await allure.description(
    "1. Open the landing page in English.\n2. Switch to Spanish and reload the page.\n3. Switch to French and reload the page.\n4. Switch back to English and reload the page."
  );
  await allure.parameter("environment", runtimeConfig.environment);
  await allure.parameter("storefront", runtimeConfig.storefront);
  await allure.parameter("browser", runtimeConfig.browser);

  await landingPage.open();

  await landingPage.header.openLanguageMenu("EN");
  await landingPage.header.selectLanguage("ES");
  await landingPage.reload();

  await landingPage.header.openLanguageMenu("ES");
  await landingPage.header.selectLanguage("FR");
  await landingPage.reload();

  await landingPage.header.openLanguageMenu("FR");
  await landingPage.header.selectLanguage("EN");
  await landingPage.reload();
});
