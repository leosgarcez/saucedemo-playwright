import { test, expect, type Page } from '@playwright/test';

// Public demo credentials are the fallback; environment variables override them.
const USERNAME = process.env.SAUCE_USERNAME ?? 'standard_user';
const PASSWORD = process.env.SAUCE_PASSWORD ?? 'secret_sauce';
const PRODUCT = 'Sauce Labs Backpack';

async function login(page: Page, username: string, password: string) {
  await page.getByPlaceholder('Username').fill(username);
  await page.getByPlaceholder('Password').fill(password);
  await page.getByRole('button', { name: 'Login' }).click();
}

test('TC01 - Customer journey: add and remove a product', async ({ page }) => {
  const productCards = page.getByTestId('inventory-item');
  const selectedProduct = productCards.filter({
    has: page.getByText(PRODUCT, { exact: true }),
  });
  const cartBadge = page.getByTestId('shopping-cart-badge');
  const pageTitle = page.getByTestId('title');

  await test.step('01. Open the website', async () => {
    await page.goto('/');
    await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();
  });

  await test.step('02. Log in with the provided credentials', async () => {
    await login(page, USERNAME, PASSWORD);
  });

  await test.step('03. Confirm the products page is displayed', async () => {
    await expect(page).toHaveURL(/\/inventory\.html$/);
    await expect(pageTitle).toHaveText('Products');
  });

  await test.step('04. Find a product by its name', async () => {
    await expect(selectedProduct).toBeVisible();
  });

  await test.step('05. Add the product to the shopping cart', async () => {
    await selectedProduct.getByRole('button', { name: 'Add to cart' }).click();
  });

  await test.step('06. Confirm the cart counter shows the number of items', async () => {
    await expect(cartBadge).toHaveText('1');
  });

  await test.step('07. Open the shopping cart', async () => {
    await page.getByTestId('shopping-cart-link').click();
    await expect(page).toHaveURL(/\/cart\.html$/);
    await expect(pageTitle).toHaveText('Your Cart');
  });

  await test.step('08. Confirm the correct product is in the cart', async () => {
    await expect(productCards).toHaveCount(1);
    await expect(selectedProduct).toBeVisible();
  });

  await test.step('09. Remove the product from the cart', async () => {
    await selectedProduct.getByRole('button', { name: 'Remove' }).click();
  });

  await test.step('10. Confirm the cart is empty', async () => {
    await expect(productCards).toHaveCount(0);
    await expect(cartBadge).toBeHidden();
  });
});

test('TC02 - Invalid password shows an error and keeps the user logged out', async ({ page }) => {
  await page.goto('/');
  await login(page, USERNAME, 'wrong_password');

  await expect(page.getByTestId('error')).toContainText(
    'Username and password do not match',
  );
  await expect(page).not.toHaveURL(/inventory/);
});
