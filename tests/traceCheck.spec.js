const { test, expect } = require('@playwright/test');

test('automatic trace check', async ({ page }) => {

    await page.goto('https://example.com');

    // Intentionally fail the test
    await expect(page.locator('h1')).toHaveText('WRONG TEXT');

});