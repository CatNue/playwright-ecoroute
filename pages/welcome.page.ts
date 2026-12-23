import { Locator, Page } from '@playwright/test';
import { paths } from '../test-data/paths';

export class WelcomePage {
  readonly heading: Locator;
  readonly location: Locator;
  readonly getStarted: Locator;

  constructor(private readonly page: Page) {
    this.heading = page.getByRole('heading', { name: /Waste collection, made smarter/i });
    this.location = page.getByText(/Barangay Talamban, Cebu City/i).first();
    this.getStarted = page.getByRole('button', { name: 'Get Started' });
  }

  step(name: 'DATA' | 'PREDICTION' | 'ROUTE' | 'COLLECTION'): Locator {
    return this.page.getByRole('heading', { name, exact: true }).first();
  }

  async goto() {
    await this.page.goto(paths.welcome);
  }
}
