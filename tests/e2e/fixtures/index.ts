import { test as base, expect } from '@playwright/test';
import { LoginPage } from '../../../pages/login.page';
import { WelcomePage } from '../../../pages/welcome.page';
import { SignupPage, ForgotPasswordPage } from '../../../pages/account.page';
import { hasCredentials, validUser } from '../../../test-data/users';

type Fixtures = {
  loginPage: LoginPage;
  welcome: WelcomePage;
  signup: SignupPage;
  forgot: ForgotPasswordPage;
  /** Logs in through the UI first. Every test gets a fresh browser context, so tests stay independent. */
  loggedIn: void;
};

export const test = base.extend<Fixtures>({
  loginPage: async ({ page }, use) => use(new LoginPage(page)),
  welcome: async ({ page }, use) => use(new WelcomePage(page)),
  signup: async ({ page }, use) => use(new SignupPage(page)),
  forgot: async ({ page }, use) => use(new ForgotPasswordPage(page)),
  loggedIn: async ({ page, loginPage }, use) => {
    base.skip(!hasCredentials, 'Set TEST_USER_EMAIL and TEST_USER_PASSWORD in .env');
    await loginPage.goto();
    await loginPage.login(validUser.username, validUser.password);
    await expect(page).toHaveURL(/\/welcome/);
    await use();
  },
});

export { expect };
