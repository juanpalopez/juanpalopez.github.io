import { test, expect } from '@playwright/test';

test.describe('Writing list', () => {
  test('renders the writing index', async ({ page }) => {
    await page.goto('/writing');
    await expect(page.getByRole('heading', { name: 'writing/' })).toBeVisible();
  });

  test('lists published posts', async ({ page }) => {
    await page.goto('/writing');
    await expect(page.locator('.post-row').first()).toBeVisible();
  });
});

test.describe('Writing post', () => {
  test('renders an individual post', async ({ page }) => {
    await page.goto('/writing/taking-the-road-out-of-tower-defense');
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Taking the road out of tower defense');
  });

  test('post page has author card', async ({ page }) => {
    await page.goto('/writing/taking-the-road-out-of-tower-defense');
    await expect(page.locator('.author-card')).toBeVisible();
  });
});
