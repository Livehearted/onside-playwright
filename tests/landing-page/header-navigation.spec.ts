import * as allure from "allure-js-commons";
import { runtimeConfig } from "../../src/config/runtime.config";
import { test } from "../../src/fixtures/landing.fixture";

test("Scenario 3: Навигация по разделам через хедер", async ({ landingPage }) => {
  await allure.parentSuite("Landing page");
  await allure.suite("Header navigation");
  await allure.description(
    "1. Open the Onside Home page and hover its header item.\n2. Open Dev and Docs in new tabs and close them.\n3. Navigate to Store in the current tab."
  );
  await allure.parameter("environment", runtimeConfig.environment);
  await allure.parameter("storefront", runtimeConfig.storefront);
  await allure.parameter("browser", runtimeConfig.browser);

  await landingPage.open();

  await landingPage.header.hoverNavigationItem("Home");

  await landingPage.header.hoverNavigationItem("Dev");
  const developerPage = await landingPage.header.openExternalNavigationItem("Dev");
  await landingPage.header.closeExternalPage(developerPage);

  await landingPage.header.hoverNavigationItem("Docs");
  const docsPage = await landingPage.header.openExternalNavigationItem("Docs");
  await landingPage.header.closeExternalPage(docsPage);

  await landingPage.header.hoverNavigationItem("Store");
  await landingPage.header.openNavigationItem("Store");
});
