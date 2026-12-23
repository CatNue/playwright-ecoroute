import { test, expect } from '../fixtures';

test.describe('Account Pages (sign up / forgot password)', () => {
  test('TC-29 Sign up link opens the sign-up page', async ({ page, loginPage }) => {
    await loginPage.goto();
    await loginPage.signupLink.click();
    await expect(page).toHaveURL(/\/signup/);
  });

  test('TC-30 sign-up page shows a form', async ({ signup }) => {
    await signup.goto();
    await expect(signup.firstInput).toBeVisible();
  });

  test('TC-31 empty sign-up submit stays on the sign-up page', async ({ page, signup }) => {
    await signup.goto();
    await signup.submit.click();
    await expect(page).toHaveURL(/\/signup/);
  });

  test('TC-32 sign-up page links back to login', async ({ page, signup }) => {
    await signup.goto();
    await signup.loginLink.click();
    await expect(page).toHaveURL(/\/login/);
  });

  test('TC-33 Forgot password link opens the recovery page', async ({ page, loginPage }) => {
    await loginPage.goto();
    await loginPage.forgotLink.click();
    await expect(page).toHaveURL(/\/forgot-password/);
  });

  test('TC-34 forgot-password page shows an input', async ({ forgot }) => {
    await forgot.goto();
    await expect(forgot.firstInput).toBeVisible();
  });

  test('TC-35 empty forgot-password submit stays on the page', async ({ page, forgot }) => {
    await forgot.goto();
    await forgot.submit.click();
    await expect(page).toHaveURL(/\/forgot-password/);
  });

  test('TC-36 forgot-password page links back to login', async ({ page, forgot }) => {
    await forgot.goto();
    await forgot.loginLink.click();
    await expect(page).toHaveURL(/\/login/);
  });
});

test.describe('Responsive Layout', () => {
  test.describe('mobile', () => {
    test.use({ viewport: { width: 390, height: 844 } });

    test('TC-37 login form is usable on a mobile viewport', async ({ loginPage }) => {
      await loginPage.goto();
      await expect(loginPage.username).toBeVisible();
      await expect(loginPage.submit).toBeVisible();
    });

    test('TC-39 welcome page Get Started is visible on a mobile viewport', async ({ loggedIn, welcome }) => {
      void loggedIn;
      await expect(welcome.getStarted).toBeVisible();
    });
  });

  test.describe('desktop', () => {
    test.use({ viewport: { width: 1440, height: 900 } });

    test('TC-38 login form is usable on a desktop viewport', async ({ loginPage }) => {
      await loginPage.goto();
      await expect(loginPage.username).toBeVisible();
      await expect(loginPage.submit).toBeVisible();
    });
  });
});
