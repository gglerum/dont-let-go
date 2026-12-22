import { expect, test } from '@playwright/test';

// Deze test opent de gebouwde app op hetzelfde pad als op GitHub Pages.
// De titel komt uit het script: klopt het pad niet, dan blijft de pagina leeg en faalt de test.
test('de gebouwde app werkt in de map /dont-let-go/', async ({ page }) => {
  await page.goto('http://localhost:4173/dont-let-go/');
  await expect(page.getByRole('heading', { name: "Don't let go" })).toBeVisible();
});
