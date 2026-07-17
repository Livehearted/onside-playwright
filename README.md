# Onside Playwright tests

TypeScript + Playwright automation for scenarios 1 and 3 from the supplied test document.

## Defaults

- Browser: `chromium`
- Browser mode: headed (`headless: false`)
- Base URL: `https://onside.io`

## Install

```bash
npm install
npx playwright install chromium
```

## Run

```bash
npm test
npm run test:scenario-1
npm run test:scenario-3
```

The browser opens in a visible window by default.

## Allure

```bash
npm run allure:serve
```

Or generate and open a persistent report:

```bash
npm run allure:generate
npm run allure:open
```

Allure CLI requires Java.

## Structure

```text
src/pages/landing-page/
├── landing.page.ts
└── components/header/header.component.ts
```

The page object structure mirrors the UI hierarchy. Every page object action is reported through `allure.step`.

No explicit assertions are included because the task requested assertions only when explicitly asked. Failures still surface when required controls, navigation events, or expected language states are unavailable during the flow.

`docs/features.html` defines the Allure area and features used by the tests:

- `Landing page` → `Header navigation`
- `Landing page` → `Localization`
