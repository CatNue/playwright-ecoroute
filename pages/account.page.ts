import { Locator, Page } from '@playwright/test';
import { paths } from '../test-data/paths';

/** Sign-up page. Locators are generic because they were not scanned individually. */
export class SignupPage {
  readonly firstInput: Locator;
  readonly submit: Locator;
  readonly loginLink: Locator;

  constructor(private readonly page: Page) {
    this.firstInput = page.locator('input').first();
    this.submit = page.getByRole('button', { name: /sign up|create|register|submit|continue/i }).first();
    this.loginLink = page.getByRole('link', { name: /log\s?in|sign\s?in|back/i }).first();
  }

  async goto() {
    await this.page.goto(paths.signup);
  }
}

export class ForgotPasswordPage {
  readonly firstInput: Locator;
  readonly submit: Locator;
  readonly loginLink: Locator;

  constructor(private readonly page: Page) {
    this.firstInput = page.locator('input').first();
    this.submit = page.getByRole('button', { name: /send|reset|submit|continue|recover/i }).first();
    this.loginLink = page.getByRole('link', { name: /log\s?in|sign\s?in|back/i }).first();
  }

  async goto() {
    await this.page.goto(paths.forgotPassword);
  }
}
