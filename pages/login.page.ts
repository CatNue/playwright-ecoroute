import { Locator, Page } from '@playwright/test';
import { paths } from '../test-data/paths';

export class LoginPage {
  readonly heading: Locator;
  readonly description: Locator;
  readonly username: Locator;
  readonly password: Locator;
  readonly togglePassword: Locator;
  readonly rememberMe: Locator;
  readonly submit: Locator;
  readonly error: Locator;
  readonly signupLink: Locator;
  readonly forgotLink: Locator;

  constructor(private readonly page: Page) {
    this.heading = page.getByRole('heading', { name: 'Welcome Back' });
    this.description = page.getByText(/manage waste collection in Barangay Talamban/i);
    this.username = page.getByPlaceholder('Enter your username');
    this.password = page.getByPlaceholder('Enter your password');
    this.togglePassword = page.getByRole('button', { name: 'Show or hide password' });
    this.rememberMe = page.getByRole('checkbox', { name: /remember me/i });
    this.submit = page.getByRole('button', { name: 'Log In' });
    this.error = page.getByText(/Invalid username\/email or password/i);
    this.signupLink = page.getByRole('link', { name: 'Sign up' });
    this.forgotLink = page.getByRole('link', { name: 'Forgot password?' });
  }

  async goto() {
    await this.page.goto(paths.login);
  }

  async fill(username: string, password: string) {
    await this.username.fill(username);
    await this.password.fill(password);
  }

  async login(username: string, password: string) {
    await this.fill(username, password);
    await this.submit.click();
  }
}
