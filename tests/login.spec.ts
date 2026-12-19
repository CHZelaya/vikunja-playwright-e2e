import { test, expect } from '@playwright/test';

test('login page renders the sign-in button', async ({ page }) => {
    await page.goto('/login');

    // Log in button only renders after the page has loaded and the form is visible
    await expect(page.getByRole('button', { name: 'Loginx' })).toBeVisible();
});