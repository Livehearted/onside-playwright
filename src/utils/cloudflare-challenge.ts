import { type Page } from "@playwright/test";

const cloudflareHeading = /(?:performing security verification|verifying you are human)/i;

export async function throwIfCloudflareChallenge(page: Page): Promise<void> {
  const challengeVisible = await page
    .getByRole("heading", { name: cloudflareHeading })
    .isVisible()
    .catch(() => false);

  if (!challengeVisible) {
    return;
  }

  const rayId = await page
    .locator("code")
    .filter({ visible: true })
    .first()
    .textContent()
    .catch(() => null);
  const rayIdDetails = rayId?.trim() ? ` Ray ID: ${rayId.trim()}.` : "";

  throw new Error(
    `Cloudflare security verification blocked the test.${rayIdDetails} ` +
      "The Onside application is not available on the current page."
  );
}
