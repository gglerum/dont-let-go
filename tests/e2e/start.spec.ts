import { expect, test } from '@playwright/test';

test('de startpagina toont de titel', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: "Don't let go" })).toBeVisible();
});
