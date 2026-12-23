import { Page } from '@playwright/test';

/** Make every POST request fail, to simulate the network/API being down during login. */
export async function failAllPosts(page: Page) {
  await page.route('**/*', (route) =>
    route.request().method() === 'POST' ? route.abort('failed') : route.continue(),
  );
}
