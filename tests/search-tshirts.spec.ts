import { test, expect } from '@playwright/test';

test('search for T-shirts and verify product', async ({ page }) => {
  await page.goto('http://www.automationpractice.pl/index.php');
  await page.getByRole('textbox', { name: 'Search' }).fill('T-shirts');
  await page.getByRole('button', { name: '' }).click();
  // Assert only the product heading in the search results is visible
  const productHeading = page.locator('#center_column h5:has-text("Faded Short Sleeve T-shirts")');
  await expect(productHeading).toBeVisible();
});
