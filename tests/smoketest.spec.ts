import { test, expect } from '@playwright/test';

test('smoke test', async ({ page }) => {
    await page.goto('/login')

    // Expect a page "to contain" a log in button. 
    await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();
})