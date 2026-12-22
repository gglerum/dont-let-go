import { createConverter, type Platform } from './convert';
import type { RawReading, SensorSample } from './types';

/** Zo lang wachten we op de eerste meting. Verhuist in stap 5 naar config.json. */
const FIRST_READING_TIMEOUT_MS = 1000;

interface SensorHandlers {
  onReading: (raw: RawReading, sample: SensorSample) => void;
  onNoSensors: () => void;
}

/**
 * Luistert naar de sensoren. Roep dit pas aan nadat er toestemming is,
 * anders loopt de wachttijd al terwijl de gebruiker de vraag nog leest.
 */
export function startSensors(platform: Platform, handlers: SensorHandlers): void {
  const convert = createConverter(platform);
  let orientation: RawReading['orientation'] = null;

  // We blijven na deze melding luisteren: een trage sensor kan alsnog beginnen.
  const timeout = setTimeout(handlers.onNoSensors, FIRST_READING_TIMEOUT_MS);

  // Stand en beweging komen als losse gebeurtenissen binnen. We bewaren de laatste stand
  // en voegen die toe aan de volgende beweging.
  window.addEventListener('deviceorientation', (event) => {
    orientation = { alpha: event.alpha, beta: event.beta, gamma: event.gamma };
  });

  window.addEventListener('devicemotion', (event) => {
    const raw = readMotion(event, orientation);
    const sample = convert(raw);
    // Een laptop zonder sensoren stuurt soms één lege meting. Die telt niet mee.
    if (!sample) return;
    clearTimeout(timeout);
    handlers.onReading(raw, sample);
  });
}

/** Kopieert de waarden, zodat ze niet meer aan de browser vastzitten. */
function readMotion(event: DeviceMotionEvent, orientation: RawReading['orientation']): RawReading {
  const { acceleration: a, accelerationIncludingGravity: g, rotationRate: r } = event;
  return {
    t: event.timeStamp,
    acceleration: a && { x: a.x, y: a.y, z: a.z },
    accelerationIncludingGravity: g && { x: g.x, y: g.y, z: g.z },
    rotationRate: r && { alpha: r.alpha, beta: r.beta, gamma: r.gamma },
    orientation,
  };
}
