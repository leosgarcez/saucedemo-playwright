# SauceDemo - Playwright tests

## Requirements
Node.js (current LTS) and npm.

## Install
```
npm install
npx playwright install
```
On Linux, use `npx playwright install --with-deps` if system libraries are missing.

## Run
```
npx playwright test     # headless
npm run test:headed     # with a visible browser
npm run report          # open the HTML report
npm run typecheck
```

## Credentials
The public demo credentials are used by default. To override them, set `SAUCE_USERNAME` and `SAUCE_PASSWORD`.

macOS/Linux:
```
SAUCE_USERNAME=standard_user SAUCE_PASSWORD=secret_sauce npx playwright test
```
PowerShell:
```
$env:SAUCE_USERNAME="standard_user"; $env:SAUCE_PASSWORD="secret_sauce"; npx playwright test
```

## Coverage
- Customer journey: login, add to cart, check the badge and cart, remove, confirm the cart is empty.
- Negative case: login with an invalid password.

Screenshots and traces are kept in `test-results/` when a test fails.

## Design decisions
- Locators use `data-test` IDs, roles, placeholders and visible text. The product is found by name, not by position.
- No fixed waits; web-first assertions retry automatically.
- No Page Object Model: with two tests, a small `login` helper is enough.
- Chromium only, to keep the exercise focused.
