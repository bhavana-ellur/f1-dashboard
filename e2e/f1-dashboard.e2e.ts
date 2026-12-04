import { test, expect } from '@playwright/test';

const NAV_BUTTONS = [
  'dashboard', 'standings', 'constructors', 'calendar', 'tracks',
  'weather', 'laps', 'telemetry', 'strategy', 'predictions', 'about',
];

test.describe('F1 Analytics Dashboard', () => {
  test('home page loads with no uncaught errors', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (e) => errors.push(e.message));

    const response = await page.goto('/');
    expect(response?.status()).toBe(200);
    await expect(page.locator('body')).toContainText(/F1|Formula/i);
    expect(errors).toEqual([]);
  });

  test('page has a title', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveTitle(/.+/);
  });

  test('home page shows the team cards', async ({ page }) => {
    await page.goto('/');
    for (const team of ['McLaren', 'Ferrari', 'Mercedes', 'Red Bull']) {
      await expect(page.getByText(team, { exact: true }).first()).toBeVisible();
    }
  });

  test('does not crash when external APIs fail', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (e) => errors.push(e.message));

    await page.route('**/*', (route) =>
      ['fetch', 'xhr'].includes(route.request().resourceType())
        ? route.abort()
        : route.continue()
    );

    await page.goto('/');
    await expect(page.locator('body')).toBeVisible();
    expect(errors).toEqual([]);
  });

  test('mobile layout has no horizontal scrolling', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto('/');
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth
    );
    expect(overflow).toBeLessThanOrEqual(1);
  });

  for (const name of NAV_BUTTONS) {
    test(`navbar: "${name}" opens without errors`, async ({ page }) => {
      const errors: string[] = [];
      page.on('pageerror', (e) => errors.push(e.message));

      await page.goto('/');
      await page.getByRole('button', { name, exact: true }).click();
      await expect(page.locator('body')).toBeVisible();
      expect(errors).toEqual([]);
    });
  }
});