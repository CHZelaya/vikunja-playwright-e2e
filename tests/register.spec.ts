import { test, expect } from '@playwright/test';

test.use({ storageState: { cookies: [], origins: [] } });

test.describe('Registration', () => {

    test('REG-01: Enter valid credentials and land on home page', async ({ page }) => {

        const username = `user-${crypto.randomUUID().slice(0, 8)}`;
        const email = page.getByRole('textbox', { name: 'Email address' });

        await page.goto('/register');
        await page.getByRole('textbox', { name: 'Username' }).fill(username);
        await email.fill(`${username}@example.com`);
        await page.getByRole('textbox', { name: 'Password' }).fill('password');
        await page.getByRole('button', { name: 'Create account' }).click();
        await expect(page).toHaveURL('/');

        // Current Tasks is always visible on the Overview Page that is loaded after successful registration/login
        await expect(page.getByRole('heading', { name: 'Current Tasks' })).toBeVisible();

        // The user's username is displayed in the top right corner of the page after successful registration/login
        await expect(page.getByRole('button', { name: username })).toBeVisible();

    });

    test('REG-02: Register, invalid email format -> email error message', async ({ page }) => {

        const username = `user-${crypto.randomUUID().slice(0, 8)}`;
        const email = page.getByRole('textbox', { name: 'Email address' });

        await page.goto('/register');
        await page.getByRole('textbox', { name: 'Username' }).fill(username);
        await email.fill(`${username}example.com`);
        await email.blur();

        // Error message appears when moving away from the targeted input field.
        await expect(page.locator('#email-error')).toContainText('Please enter a valid email address.');

        await page.getByRole('textbox', { name: 'Password' }).fill('password');

        // The "Create Account" button is disabled unless field validation passes.
        await expect(page.getByRole('button', { name: 'Create account' })).toBeDisabled();

    });

    test('REG-03: Register, password 7 chars -> password error message', async ({ page }) => {

        const username = `user-${crypto.randomUUID().slice(0, 8)}`;
        const email = page.getByRole('textbox', { name: 'Email address' });
        const password = page.getByRole('textbox', { name: 'Password' });

        await page.goto('/register');
        await page.getByRole('textbox', { name: 'Username' }).fill(username);
        await email.fill(`${username}@example.com`);
        await password.fill('passwor');
        await password.blur();
        // Error message appears when moving away from the targeted input field.
        await expect(page.locator('#password-error')).toContainText('Password must have at least 8 characters.');

        // The "Create Account" button is disabled unless field validation passes.
        await expect(page.getByRole('button', { name: 'Create account' })).toBeDisabled();

    });

    test('REG-05: Register, whitespace only password -> rejected', async ({ page }) => {

        test.fail(true, 'Bug in pinned version (2.7.1) This test is failing because the password field is not rejecting whitespace only passwords.');

        const username = `user-${crypto.randomUUID().slice(0, 8)}`;
        const email = page.getByRole('textbox', { name: 'Email address' });
        const password = page.getByRole('textbox', { name: 'Password' });

        await page.goto('/register');
        await page.getByRole('textbox', { name: 'Username' }).fill(username);
        await email.fill(`${username}@example.com`);
        await password.fill('        ');
        await password.blur();

        // The "Create Account" button is disabled unless field validation passes.
        await expect(page.getByRole('button', { name: 'Create account' })).toBeDisabled();

    });


});

