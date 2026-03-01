import { test, expect } from '@playwright/test';
import { GooglePage } from '../pages/GooglePage';

test('Google search for India and verify results', async ({ page }) => {
  const googlePage = new GooglePage(page);
  await googlePage.goto();
  await googlePage.search('India');
  await googlePage.verifyResults();
  
});



