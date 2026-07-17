export const supportedEnvironments = ["dev"] as const;
export const supportedStorefronts = ["river_valley"] as const;
export const supportedBrowsers = ["chromium", "firefox", "webkit"] as const;

export type Environment = (typeof supportedEnvironments)[number];
export type Storefront = (typeof supportedStorefronts)[number];
export type Browser = (typeof supportedBrowsers)[number];

const environment = process.env.ENVIRONMENT ?? "dev";
const storefront = process.env.STOREFRONT ?? "river_valley";
const browser = process.env.BROWSER ?? "chromium";

if (!supportedEnvironments.includes(environment as Environment)) {
  throw new Error(`Unsupported environment: ${environment}`);
}

if (!supportedStorefronts.includes(storefront as Storefront)) {
  throw new Error(`Unsupported storefront: ${storefront}`);
}

if (!supportedBrowsers.includes(browser as Browser)) {
  throw new Error(`Unsupported browser: ${browser}`);
}

export const runtimeConfig = {
  environment: environment as Environment,
  storefront: storefront as Storefront,
  browser: browser as Browser,
  baseUrl: process.env.BASE_URL ?? "https://onside.io"
} as const;
