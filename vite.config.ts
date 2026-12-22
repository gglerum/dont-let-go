import { defineConfig } from 'vitest/config';

export default defineConfig({
  // Vaste poort: de poortdoorsturing naar de telefoon rekent op 5173.
  server: { port: 5173, strictPort: true },
  // Vitest alleen de unit-tests laten draaien; tests/e2e is van Playwright.
  test: { include: ['tests/unit/**/*.test.ts'] },
});
