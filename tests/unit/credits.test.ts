import { readdirSync, readFileSync } from 'node:fs';
import { expect, test } from 'vitest';

// Regel van het project: geen geluid zonder bron en licentie.
test('elk bronbestand voor geluid staat in CREDITS.md', () => {
  const credits = readFileSync('public/sounds/CREDITS.md', 'utf8');
  const files = readdirSync('assets/audio-bron');

  expect(files.length).toBeGreaterThan(0);
  expect(files.filter((file) => !credits.includes(file))).toEqual([]);
});
