import { test, expect, type Page } from '@playwright/test';

// Public demo credentials are the fallback; environment variables override them.
const USERNAME = process.env.SAUCE_USERNAME ?? 'standard_user';
const PASSWORD = process.env.SAUCE_PASSWORD ?? 'secret_sauce';
const PRODUCT = 'Sauce Labs Backpack';

async function login(page: Page, username: string, password: string) {
  await page.goto('/');
  await page.getByPlaceholder('Username').fill(username);
  await page.getByPlaceholder('Password').fill(password);
  await page.getByRole('button', { name: 'Login' }).click();
}

test('user can add a product to the cart and remove it', async ({ page }) => {
  const productCards = page.getByTestId('inventory-item');
  const selectedProduct = productCards.filter({
    has: page.getByText(PRODUCT, { exact: true }),
  });
  const cartBadge = page.getByTestId('shopping-cart-badge');

  await test.step('log in and see the products page', async () => {
    await login(page, USERNAME, PASSWORD);
    await expect(page).toHaveURL(/\/inventory\.html$/);
    await expect(page.getByTestId('title')).toHaveText('Products');
  });

  await test.step('add the product to the cart', async () => {
    await selectedProduct.getByRole('button', { name: 'Add to cart' }).click();
    await expect(cartBadge).toHaveText('1');
  });

  await test.step('open the cart and check the product', async () => {
    await page.getByTestId('shopping-cart-link').click();
    await expect(page).toHaveURL(/\/cart\.html$/);
    await expect(page.getByTestId('title')).toHaveText('Your Cart');
    await expect(productCards).toHaveCount(1);
    await expect(selectedProduct).toBeVisible();
  });

  await test.step('remove the product and confirm the cart is empty', async () => {
    await selectedProduct.getByRole('button', { name: 'Remove' }).click();
    await expect(productCards).toHaveCount(0);
    await expect(cartBadge).toBeHidden();
  });
});

test('invalid password shows an error and keeps the user logged out', async ({ page }) => {
  await login(page, USERNAME, 'wrong_password');

  await expect(page.getByTestId('error')).toContainText(
    'Username and password do not match',
  );
  await expect(page).not.toHaveURL(/inventory/);
});
