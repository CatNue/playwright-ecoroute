import { test, expect } from '../fixtures';

test.describe('Welcome Page & Collection Process (logged in)', () => {
  test.beforeEach(async ({ loggedIn }) => {
    void loggedIn;
  });

  test('TC-19 welcome heading is shown after login', async ({ welcome }) => {
    await expect(welcome.heading).toBeVisible();
  });

  test('TC-20 welcome page shows Barangay Talamban, Cebu City', async ({ welcome }) => {
    await expect(welcome.location).toBeVisible();
  });

  test('TC-21 process lists DATA, PREDICTION, ROUTE and COLLECTION steps', async ({ welcome }) => {
    for (const step of ['DATA', 'PREDICTION', 'ROUTE', 'COLLECTION'] as const) {
      await expect(welcome.step(step)).toBeVisible();
    }
  });

  test('TC-22 DATA step says collection data is organized', async ({ page }) => {
    await expect(page.getByText(/Collection data is organized/i)).toBeVisible();
  });

  test('TC-23 PREDICTION step says AI predicts future waste', async ({ page }) => {
    await expect(page.getByText(/AI predicts future waste/i)).toBeVisible();
  });

  test('TC-24 ROUTE step says routes are planned efficiently', async ({ page }) => {
    await expect(page.getByText(/Routes are planned efficiently/i)).toBeVisible();
  });

  test('TC-25 COLLECTION step tells collectors what to do next', async ({ page }) => {
    await expect(page.getByText(/Collectors know what to do next/i)).toBeVisible();
  });

  test('TC-26 Get Started button is visible and enabled', async ({ welcome }) => {
    await expect(welcome.getStarted).toBeVisible();
    await expect(welcome.getStarted).toBeEnabled();
  });

  test('TC-27 Get Started leaves the welcome page', async ({ page, welcome }) => {
    await welcome.getStarted.click();
    await expect(page).not.toHaveURL(/\/welcome\/?$/);
  });

  test('TC-28 session persists after reloading the welcome page', async ({ page, welcome }) => {
    await page.reload();
    await expect(page).toHaveURL(/\/welcome/);
    await expect(welcome.heading).toBeVisible();
  });
});
