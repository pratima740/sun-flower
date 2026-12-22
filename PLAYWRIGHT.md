# Playwright quick start

This project uses Playwright Test with TypeScript and Chromium.

## Setup

```powershell
npm install
npx playwright install chromium
```

## Run tests

```powershell
npm test
npm run test:headed
npm run test:ui
npm run report
```

The starter test opens the Playwright documentation site. Set `baseURL` in
`playwright.config.ts` to your application URL when you are ready to test it.
Add test files under `tests/` with the `*.spec.ts` naming convention.
