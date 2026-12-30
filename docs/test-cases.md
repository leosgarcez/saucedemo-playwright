# SauceDemo - Test Suite

**Application:** https://www.saucedemo.com/
**Scope:** login and shopping cart
**Test data:** user `standard_user`, password `secret_sauce`, product `Sauce Labs Backpack`

## Open points
- `[PENDING PRODUCT INPUT]` Exact error messages for failed logins and blocked access.
- `[PENDING PRODUCT INPUT]` Should the cart persist after logout or page reload?
- Dependency: public demo site, outside our control.

## Summary

| ID | Title | Type | Priority | Level | Automated |
|---|---|---|---|---|---|
| TC01 | Add and remove a product | Happy path | P0 | E2E | Yes |
| TC02 | Invalid password | Error | P1 | E2E | Yes |
| TC03 | Empty username | Validation | P2 | E2E | No |
| TC04 | Empty password | Validation | P2 | E2E | No |
| TC05 | Locked out user | Permission | P1 | E2E | No |
| TC06 | Products page without login | Permission | P1 | E2E | No |
| TC07 | Add two products and remove one | Happy path | P1 | E2E | No |
| TC08 | Cart after page reload | Regression | P2 | E2E | No |

## Test cases

### TC01 - Add and remove a product
**Automated:** Yes - `tests/shopping-cart.spec.ts`  
**Precondition:** None

| Step | Action | Expected result |
|---|---|---|
| 01 | Open the website | Login page is displayed |
| 02 | Log in with `standard_user` / `secret_sauce` | Login is accepted |
| 03 | Check the page shown | Products page is displayed |
| 04 | Find `Sauce Labs Backpack` by its name | Product is visible |
| 05 | Click **Add to cart** on that product | Button changes to **Remove** |
| 06 | Check the cart counter | Counter shows 1 |
| 07 | Open the shopping cart | Cart page is displayed |
| 08 | Check the cart items | `Sauce Labs Backpack` is the only item |
| 09 | Click **Remove** | Product is removed |
| 10 | Check the cart | Cart is empty and the counter is not displayed |

### TC02 - Invalid password
**Automated:** Yes - `tests/shopping-cart.spec.ts`  
**Precondition:** User is on the login page

| Step | Action | Expected result |
|---|---|---|
| 1 | Enter `standard_user` and `wrong_password` | Fields are filled in |
| 2 | Click **Login** | Error message is displayed and user stays on the login page |

### TC03 - Empty username
**Precondition:** User is on the login page

| Step | Action | Expected result |
|---|---|---|
| 1 | Fill in only the password | Username stays empty |
| 2 | Click **Login** | A message indicates that the username is required |

### TC04 - Empty password
**Precondition:** User is on the login page

| Step | Action | Expected result |
|---|---|---|
| 1 | Fill in only the username | Password stays empty |
| 2 | Click **Login** | A message indicates that the password is required |

### TC05 - Locked out user
**Precondition:** User is on the login page

| Step | Action | Expected result |
|---|---|---|
| 1 | Log in as `locked_out_user` / `secret_sauce` | A message says the user is locked out and user stays on the login page |

### TC06 - Products page without login
**Precondition:** User is not logged in

| Step | Action | Expected result |
|---|---|---|
| 1 | Open `/inventory.html` directly | Products are not shown and the login page is displayed |

### TC07 - Add two products and remove one
**Precondition:** User is on the login page

| Step | Action | Expected result |
|---|---|---|
| 1 | Log in as `standard_user` / `secret_sauce` | Products page is displayed |
| 2 | Add `Sauce Labs Backpack` and `Sauce Labs Bike Light` | Cart counter shows 2 |
| 3 | Open the cart | Both products are listed |
| 4 | Remove `Sauce Labs Backpack` | Only `Sauce Labs Bike Light` remains and the counter shows 1 |

### TC08 - Cart after page reload
**Precondition:** User is on the login page

| Step | Action | Expected result |
|---|---|---|
| 1 | Log in as `standard_user` / `secret_sauce` | Products page is displayed |
| 2 | Add `Sauce Labs Backpack` | Cart counter shows 1 |
| 3 | Reload the page | `[PENDING PRODUCT INPUT]` Assumption: the product stays in the cart |

## Regression risks
- Changes to `data-test` attributes would break the automated locators.
- Changes to login or session handling can affect TC01, TC02, TC05 and TC06.
- Changes to cart state can affect TC01, TC07 and TC08.
