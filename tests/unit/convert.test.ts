import { describe, expect, test } from 'vitest';
import { createConverter, detectPlatform } from '../../src/sensors/convert';
import type { RawReading, Vec3 } from '../../src/sensors/types';

// Let op: dit zijn zelfbedachte metingen. Ze testen het rekenwerk, niet of een echte telefoon
// deze assen en tekens gebruikt. Dat controleren we met opnames.
function reading(values: Partial<RawReading>): RawReading {
  return {
    t: 0,
    acceleration: { x: 0, y: 0, z: 0 },
    accelerationIncludingGravity: { x: 0, y: 0, z: 9.81 },
    rotationRate: { alpha: 0, beta: 0, gamma: 0 },
    orientation: null,
    ...values,
  };
}

function expectVec(actual: Vec3 | undefined, x: number, y: number, z: number) {
  expect(actual?.x).toBeCloseTo(x);
  expect(actual?.y).toBeCloseTo(y);
  expect(actual?.z).toBeCloseTo(z);
}

describe('omzetten naar SensorSample', () => {
  test('plat met het scherm omhoog: down wijst door de achterkant', () => {
    expectVec(createConverter('android')(reading({}))?.down, 0, 0, -1);
  });

  test('rechtop: down wijst naar de onderkant van de telefoon', () => {
    const raw = reading({ accelerationIncludingGravity: { x: 0, y: 9.81, z: 0 } });
    expectVec(createConverter('android')(raw)?.down, 0, -1, 0);
  });

  test('een ruk verandert accel, maar niet de richting van down', () => {
    const raw = reading({
      acceleration: { x: 5, y: 0, z: 0 },
      accelerationIncludingGravity: { x: 5, y: 0, z: 9.81 },
    });
    const sample = createConverter('android')(raw);
    expectVec(sample?.accel, 5, 0, 0);
    expectVec(sample?.accelWithGravity, 5, 0, 9.81);
    expectVec(sample?.down, 0, 0, -1);
  });

  test('iPhone met omgekeerde tekens geeft dezelfde uitkomst als Android', () => {
    const android = createConverter('android')(
      reading({
        acceleration: { x: 1, y: 2, z: 3 },
        accelerationIncludingGravity: { x: 1, y: 2, z: 12.81 },
      }),
    );
    const iphone = createConverter('iphone')(
      reading({
        acceleration: { x: -1, y: -2, z: -3 },
        accelerationIncludingGravity: { x: -1, y: -2, z: -12.81 },
      }),
    );
    expect(iphone).toEqual(android);
  });

  test('draaisnelheid en stand worden overgenomen', () => {
    const sample = createConverter('android')(
      reading({
        rotationRate: { alpha: 1, beta: 2, gamma: 3 },
        orientation: { alpha: 10, beta: 20, gamma: 30 },
      }),
    );
    expectVec(sample?.rotation, 1, 2, 3);
    expect(sample?.orientation).toEqual({ alpha: 10, beta: 20, gamma: 30 });
  });

  test('een onvolledige stand wordt null', () => {
    const raw = reading({ orientation: { alpha: null, beta: 20, gamma: 30 } });
    expect(createConverter('android')(raw)?.orientation).toBeNull();
  });

  test('een lege meting levert niets op', () => {
    const empty = { x: null, y: null, z: null };
    const convert = createConverter('android');
    expect(convert(reading({ accelerationIncludingGravity: null }))).toBeNull();
    expect(convert(reading({ accelerationIncludingGravity: empty }))).toBeNull();
  });
});

describe('zonder losse versnelling schat het filter de zwaartekracht', () => {
  test('een korte ruk komt vooral in accel terecht', () => {
    const convert = createConverter('android');
    convert(reading({ t: 0, acceleration: null }));
    const sample = convert(
      reading({
        t: 16,
        acceleration: null,
        accelerationIncludingGravity: { x: 10, y: 0, z: 9.81 },
      }),
    );
    expect(sample?.accel.x).toBeGreaterThan(9);
    expect(sample?.down.z).toBeLessThan(-0.99);
  });

  test('een nieuwe stand wordt na een paar seconden de nieuwe down', () => {
    const convert = createConverter('android');
    convert(reading({ t: 0, acceleration: null }));
    let sample = null;
    for (let t = 16; t <= 4000; t += 16) {
      sample = convert(
        reading({ t, acceleration: null, accelerationIncludingGravity: { x: 0, y: 9.81, z: 0 } }),
      );
    }
    expect(sample?.down.y).toBeLessThan(-0.99);
  });
});

test('het platform wordt herkend aan de browsernaam', () => {
  expect(detectPlatform('Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X)')).toBe('iphone');
  expect(detectPlatform('Mozilla/5.0 (Linux; Android 13; Redmi Note 10 Pro)')).toBe('android');
});
