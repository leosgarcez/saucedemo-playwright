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

## Traceability
Each requirement maps to the `test.step` with the same number in TC01.

| Step | Requirement |
|---|---|
| 01 | Open the website |
| 02 | Log in |
| 03 | Products page is displayed |
| 04 | Find a product by name |
| 05 | Add it to the cart |
| 06 | Cart counter is correct |
| 07 | Open the cart |
| 08 | Correct product is in the cart |
| 09 | Remove the product |
| 10 | Cart is empty |

TC02 covers the optional invalid login scenario.

Screenshots and traces are kept in `test-results/` when a test fails.

## Design decisions
- Locators use `data-test` IDs, roles, placeholders and visible text. The product is found by name, not by position.
- No fixed waits; web-first assertions retry automatically.
- No Page Object Model: with two tests, a small `login` helper is enough.
- Chromium only, to keep the exercise focused.
