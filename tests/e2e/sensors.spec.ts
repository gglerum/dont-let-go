import { expect, test, type Page } from '@playwright/test';

/** Laat de browser het gegeven antwoord geven op de toestemmingsvraag. */
async function answerPermission(page: Page, answer: 'granted' | 'denied' | 'prompt') {
  await page.addInitScript((result) => {
    for (const type of [window.DeviceMotionEvent, window.DeviceOrientationEvent]) {
      Object.defineProperty(type, 'requestPermission', { value: async () => result });
    }
  }, answer);
}

/** Bootst een telefoon na die plat op tafel ligt en om de x-as draait. */
async function sendReadings(page: Page, gravityZ: number) {
  await page.evaluate((z) => {
    setInterval(() => {
      // WebKit laat ons geen echt DeviceMotionEvent maken. Een gewoon event met dezelfde
      // velden werkt in beide browsers.
      window.dispatchEvent(
        Object.assign(new Event('deviceorientation'), { alpha: 10, beta: 20, gamma: 30 }),
      );
      window.dispatchEvent(
        Object.assign(new Event('devicemotion'), {
          acceleration: { x: 0, y: 0, z: 0 },
          accelerationIncludingGravity: { x: 0, y: 0, z },
          rotationRate: { alpha: 45, beta: 0, gamma: 0 },
        }),
      );
    }, 16);
  }, gravityZ);
}

test('na Start staan de sensorwaarden op het scherm', async ({ page, browserName }) => {
  await answerPermission(page, 'granted');
  await page.goto('/');
  // WebKit doet zich voor als iPhone, en die meldt het omgekeerde teken.
  await sendReadings(page, browserName === 'webkit' ? -9.81 : 9.81);
  await expect(page.getByRole('table')).toHaveCount(0);

  await page.getByRole('button', { name: 'Start' }).click();

  await expect(page.getByRole('row', { name: /^down/ })).toContainText('0.000.00-1.00');
  await expect(page.getByRole('row', { name: /^accelWithGravity/ })).toContainText('9.81');
  await expect(page.getByRole('row', { name: /^rotation x/ })).toContainText('45.00');
  await expect(page.getByRole('row', { name: /^orientation/ }).last()).toContainText('20.00');
});

test("het antwoord 'prompt' telt niet als weigering", async ({ page, browserName }) => {
  await answerPermission(page, 'prompt');
  await page.goto('/');
  await sendReadings(page, browserName === 'webkit' ? -9.81 : 9.81);
  await page.getByRole('button', { name: 'Start' }).click();
  await expect(page.getByRole('row', { name: /^down/ })).toContainText('-1.00');
});

test('geweigerde toestemming geeft uitleg', async ({ page }) => {
  await answerPermission(page, 'denied');
  await page.goto('/');
  await page.getByRole('button', { name: 'Start' }).click();
  await expect(page.getByRole('status')).toContainText('Geen toestemming');
});

test('zonder sensoren verschijnt een melding', async ({ page }) => {
  await answerPermission(page, 'granted');
  await page.goto('/');
  await page.getByRole('button', { name: 'Start' }).click();
  await expect(page.getByRole('status')).toContainText('Geen bewegingssensoren');
});
