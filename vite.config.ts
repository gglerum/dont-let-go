import { defineConfig } from 'vitest/config';

export default defineConfig(({ command, isPreview }) => ({
  // GitHub Pages zet de app in de map /dont-let-go/. Zonder dit pad vindt de pagina haar script niet.
  // Tijdens het ontwikkelen blijft het adres gewoon localhost:5173.
  base: command === 'build' || isPreview ? '/dont-let-go/' : '/',
  // Vaste poort: de poortdoorsturing naar de telefoon rekent op 5173.
  // Vast adres 127.0.0.1: met 'localhost' luistert Vite in de container soms alleen op IPv6 (::1),
  // en dan kan de poortdoorsturing van VS Code de server niet bereiken.
  server: { host: '127.0.0.1', port: 5173, strictPort: true },
  // De preview toont de gebouwde app, zoals die ook online staat.
  preview: { port: 4173, strictPort: true },
  // Vitest alleen de unit-tests laten draaien; tests/e2e is van Playwright.
  test: { include: ['tests/unit/**/*.test.ts'] },
}));
