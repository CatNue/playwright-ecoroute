import { test, expect } from '../fixtures';
import { validUser, hasCredentials, invalidUser, sqlInjection, whitespace } from '../../../test-data/users';
import { paths } from '../../../test-data/paths';
import { failAllPosts } from '../../../utils/network';

test.describe('Authentication & Session Handling', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
  });

  test('TC-01 login page shows heading, username, password and Log In button', async ({ loginPage }) => {
    await expect(loginPage.heading).toBeVisible();
    await expect(loginPage.username).toBeVisible();
    await expect(loginPage.password).toBeVisible();
    await expect(loginPage.submit).toBeVisible();
  });

  test('TC-02 login page shows the Barangay Talamban description', async ({ loginPage }) => {
    await expect(loginPage.description).toBeVisible();
  });

  test('TC-03 inputs show their placeholder text', async ({ loginPage }) => {
    await expect(loginPage.username).toHaveAttribute('placeholder', 'Enter your username');
    await expect(loginPage.password).toHaveAttribute('placeholder', 'Enter your password');
  });

  test('TC-04 page title contains EcoRoute', async ({ page }) => {
    await expect(page).toHaveTitle(/EcoRoute/i);
  });

  test('TC-05 password field masks its input', async ({ loginPage }) => {
    await expect(loginPage.password).toHaveAttribute('type', 'password');
  });

  test('TC-06 show/hide button reveals and hides the password', async ({ loginPage }) => {
    await loginPage.password.fill('Secret-123');
    await loginPage.togglePassword.click();
    await expect(loginPage.password).toHaveAttribute('type', 'text');
    await loginPage.togglePassword.click();
    await expect(loginPage.password).toHaveAttribute('type', 'password');
  });

  test('TC-07 remember me checkbox can be toggled', async ({ loginPage }) => {
    await expect(loginPage.rememberMe).not.toBeChecked();
    await loginPage.rememberMe.check();
    await expect(loginPage.rememberMe).toBeChecked();
  });

  test('TC-08 valid credentials sign in and land on the welcome page', async ({ page, loginPage }) => {
    test.skip(!hasCredentials, 'Set TEST_USER_EMAIL and TEST_USER_PASSWORD in .env');
    await loginPage.login(validUser.username, validUser.password);
    await expect(page).toHaveURL(/\/welcome/);
  });

  test('TC-09 wrong password shows an invalid message and stays on login', async ({ page, loginPage }) => {
    test.skip(!hasCredentials, 'Needs a real username to test a wrong password');
    await loginPage.login(validUser.username, 'Wrong-Pass-123!');
    await expect(loginPage.error).toBeVisible();
    await expect(page).toHaveURL(/\/login/);
  });

  test('TC-10 unknown username shows an invalid message', async ({ page, loginPage }) => {
    await loginPage.login(invalidUser.username, invalidUser.password);
    await expect(loginPage.error).toBeVisible();
    await expect(page).toHaveURL(/\/login/);
  });

  test('TC-11 empty form does not sign in', async ({ page, loginPage }) => {
    await loginPage.submit.click();
    await expect(page).toHaveURL(/\/login/);
    await expect(loginPage.heading).toBeVisible();
  });

  test('TC-12 username without password does not sign in', async ({ page, loginPage }) => {
    await loginPage.username.fill(invalidUser.username);
    await loginPage.submit.click();
    await expect(page).toHaveURL(/\/login/);
  });

  test('TC-13 password without username does not sign in', async ({ page, loginPage }) => {
    await loginPage.password.fill(invalidUser.password);
    await loginPage.submit.click();
    await expect(page).toHaveURL(/\/login/);
  });

  test('TC-14 whitespace-only credentials are rejected', async ({ page, loginPage }) => {
    await loginPage.login(whitespace.username, whitespace.password);
    await expect(page).toHaveURL(/\/login/);
  });

  test('TC-15 SQL injection text is rejected', async ({ page, loginPage }) => {
    await loginPage.login(sqlInjection.username, sqlInjection.password);
    await expect(page).toHaveURL(/\/login/);
    await expect(loginPage.heading).toBeVisible();
  });

  test('TC-16 pressing Enter submits the login form', async ({ loginPage }) => {
    await loginPage.fill(invalidUser.username, invalidUser.password);
    await loginPage.password.press('Enter');
    await expect(loginPage.error).toBeVisible();
  });

  test('TC-17 network failure during login keeps the user on the login page', async ({ page, loginPage }) => {
    await failAllPosts(page);
    await loginPage.login(invalidUser.username, invalidUser.password);
    await expect(page).toHaveURL(/\/login/);
    await expect(loginPage.heading).toBeVisible();
  });

  test('TC-18 logged-out visit to the welcome page redirects to login', async ({ page }) => {
    await page.goto(paths.welcome);
    await expect(page).toHaveURL(/\/login/);
  });
});
