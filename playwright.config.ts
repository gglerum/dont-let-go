import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: 'tests/e2e',
  forbidOnly: !!process.env.CI,
  use: { baseURL: 'http://localhost:5173' },
  // De app is voor telefoons: Chrome op Android en Safari op de iPhone.
  projects: [
    { name: 'chromium', use: { ...devices['Pixel 7'] } },
    { name: 'webkit', use: { ...devices['iPhone 14'] } },
  ],
  webServer: [
    {
      command: 'npm run dev',
      url: 'http://localhost:5173',
      reuseExistingServer: !process.env.CI,
    },
    {
      // Altijd opnieuw bouwen, zodat de test nooit een oude versie bekijkt.
      command: 'npm run build && npm run preview',
      url: 'http://localhost:4173/dont-let-go/',
      reuseExistingServer: false,
    },
  ],
});
