export type PermissionResult = 'granted' | 'denied' | 'unsupported';

/** requestPermission staat niet in de types van TypeScript, omdat niet elke browser het heeft. */
type MaybeAsksPermission = { requestPermission?: () => Promise<string> };

/**
 * Vraagt toestemming voor de sensoren, als de browser dat nodig vindt (iPhone).
 * Roep dit direct aan in de tik op Start: een iPhone weigert de vraag als er eerst iets anders gebeurt.
 */
export async function requestSensorPermission(): Promise<PermissionResult> {
  if (!('DeviceMotionEvent' in window)) return 'unsupported';

  const eventTypes: MaybeAsksPermission[] = [window.DeviceMotionEvent as MaybeAsksPermission];
  if ('DeviceOrientationEvent' in window) {
    eventTypes.push(window.DeviceOrientationEvent as MaybeAsksPermission);
  }

  try {
    // Beide vragen starten in dezelfde tik; pas daarna wachten we op de antwoorden.
    const answers = await Promise.all(
      eventTypes.map((type) => type.requestPermission?.() ?? 'granted'),
    );
    // Chromium antwoordt soms 'prompt': nog niet beslist. Dat is geen weigering, dus dan gaan we door.
    // Komen er toch geen metingen, dan meldt sensors.ts dat na de wachttijd.
    return answers.includes('denied') ? 'denied' : 'granted';
  } catch {
    // De browser geeft een fout als de vraag niet gesteld mag worden.
    return 'denied';
  }
}
