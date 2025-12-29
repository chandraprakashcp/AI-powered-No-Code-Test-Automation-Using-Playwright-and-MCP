import { test, expect } from '@playwright/test';

test.describe('Electoral Roll Search in TN Elections Portal', () => {

  test('Verify navigation from TN portal to Electoral Search page', async ({ page }) => {
    // Given I navigate to "https://electoralsearch.eci.gov.in/"
    await page.goto('https://electoralsearch.eci.gov.in/');
    // And I should see "Search in Electoral Roll"
    await expect(page.getByText('Search in Electoral Roll')).toBeVisible();
    // And I enter "ytdg136464" in the epicID
    await page.getByLabel('Enter EPIC Number').fill('ytdg136464');
  });
});
