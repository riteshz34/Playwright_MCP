import { Page, expect } from '@playwright/test';

export class GooglePage {
  page: Page;
  searchBox;
  searchButton;
  resultsStats;
  constructor(page: Page) {
    this.page = page;
    this.searchBox = this.page.locator('//textarea[@title="Search"]');
    this.searchButton = this.page.locator('(//input[@name="btnK"])[1]');
    this.resultsStats = this.page.locator('//*[@id="result-stats"]');
  }

  async goto() {
    await this.page.goto('https://www.google.com');
    await this.page.waitForSelector('//textarea[@title="Search"]', { state: 'visible' });
  }

  async search(term: string) {
    await expect(this.searchBox).toHaveCount(1);
    await this.searchBox.fill(term);
    await this.searchBox.press('Enter');
    await this.page.waitForSelector('//*[@id="result-stats"]', { state: 'visible' });
  }

  async verifyResults() {
    await expect(this.resultsStats).toBeVisible();
    await expect(this.page.locator('//*[@id="search"]')).toContainText('India');
  }
}
