import { test, expect } from '@playwright/test';

test.use({ storageState: { cookies: [], origins: [] } });

test.describe('Registration', () => {

    test('REG-01: Enter valid credentials and land on home page', async ({ page }) => {

        const username = `user-${crypto.randomUUID().slice(0, 8)}`;

        await page.goto('/register');
        await page.getByRole('textbox', { name: 'Username' }).fill(username);
        await page.getByRole('textbox', { name: 'Email address' }).fill(`${username}@example.com`);
        await page.getByRole('textbox', { name: 'Password' }).fill('password');
        await page.getByRole('button', { name: 'Create account' }).click();
        await expect(page).toHaveURL('/');

        // Current Tasks is always visible on the Overview Page that is loaded after successful registration/login
        await expect(page.getByRole('heading', { name: 'Current Tasks' })).toBeVisible();

        // The user's username is displayed in the top right corner of the page after successful registration/login
        await expect(page.getByRole('button', { name: username })).toBeVisible();

    });
});

