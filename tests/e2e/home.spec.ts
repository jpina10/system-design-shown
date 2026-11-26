import { expect, test } from '@playwright/test';

// Spec 002 AC-2 (and R6): the home page names the product, asks nobody to sign in,
// and every file it requests loads from under the base path.
const EXPECTED_TITLE = process.env.EXPECT_TITLE ?? 'System Design, Shown';
const TAGLINE = 'See how enterprise systems actually work, one request at a time.';

test('home page shows the product and loads every file', async ({ page }) => {
  const failures: string[] = [];
  const loaded: string[] = [];
  page.on('requestfailed', (request) => failures.push(`failed: ${request.url()}`));
  page.on('response', (response) => {
    if (response.status() >= 400) failures.push(`${response.status()}: ${response.url()}`);
    else loaded.push(new URL(response.url()).pathname);
  });

  await page.goto('./');
  await page.waitForLoadState('networkidle');

  await expect(page.getByRole('heading', { level: 1 })).toHaveText(EXPECTED_TITLE);
  await expect(page.getByText(TAGLINE)).toBeVisible();

  // No sign-in or account prompt (NFR-WEB-01, P4).
  await expect(page.getByText(/sign in|log in|create account/i)).toHaveCount(0);
  await expect(page.locator('form, input[type=password]')).toHaveCount(0);

  // The stylesheet and the icon load from under the base path (R6).
  const stylesheet = await page.locator('link[rel=stylesheet]').getAttribute('href');
  const icon = await page.locator('link[rel=icon]').getAttribute('href');
  expect(stylesheet).toMatch(/^\/system-design-shown\//);
  expect(icon).toMatch(/^\/system-design-shown\//);
  for (const href of [stylesheet!, icon!]) {
    const response = await page.request.get(href);
    expect(response.status(), href).toBe(200);
  }
  expect(loaded).toContain(stylesheet);

  // Nothing the page asked for failed (D5).
  expect(failures).toEqual([]);
});
