import { test, expect } from '@playwright/test';

test.describe('Electoral Roll Search in TN Elections Portal', () => {

  test('Verify navigation from TN portal to Electoral Search page', async ({ page }) => {
    // Given I navigate to TN Elections website "https://www.elections.tn.gov.in/"
    await page.goto('https://www.elections.tn.gov.in/');
    // When I click on the "Services" dropdown menu
    await page.getByRole('button', { name: 'Services' }).click();
    // And I click on "Search Your Name In Electoral Roll" menu
    await page.getByRole('link', { name: 'Search Your Name in Electoral Roll' }).click();
  });

  test('Verify language selection to Tamil on Electoral Search page', async ({ page }) => {
    // When I click on the "Select Language" dropdown
    await page.getByRole('link', { name: 'தமிழ்' }).click();
  });
});
