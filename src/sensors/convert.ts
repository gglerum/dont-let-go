import type { Orientation, RawReading, SensorSample, Vec3 } from './types';

export type Platform = 'android' | 'iphone';

/** Hoe snel het filter de zwaartekracht volgt. Verhuist in stap 5 naar config.json. */
const GRAVITY_FILTER_MS = 500;

type RotationSource = { from: keyof Orientation; sign: 1 | -1 };

interface PlatformAxes {
  /** iPhone meldt versnellingen met een omgekeerd teken. */
  accelSign: 1 | -1;
  /** Welke waarde uit rotationRate hoort bij welke as? */
  rotation: Record<keyof Vec3, RotationSource>;
}

// VOORLOPIG: deze tabel is nog niet gecontroleerd met opnames van echte telefoons.
// Android leggen we vast in stap 4, de iPhone zodra er een beschikbaar is.
const AXES: Record<Platform, PlatformAxes> = {
  android: {
    accelSign: 1,
    rotation: {
      x: { from: 'alpha', sign: 1 },
      y: { from: 'beta', sign: 1 },
      z: { from: 'gamma', sign: 1 },
    },
  },
  iphone: {
    accelSign: -1,
    rotation: {
      x: { from: 'alpha', sign: 1 },
      y: { from: 'beta', sign: 1 },
      z: { from: 'gamma', sign: 1 },
    },
  },
};

/** Herkent het platform aan de browsernaam. Die naam blijft op het toestel. */
export function detectPlatform(userAgent: string): Platform {
  return /iPhone|iPad|iPod/.test(userAgent) ? 'iphone' : 'android';
}

/**
 * Maakt een functie die ruwe metingen omzet naar SensorSample.
 * De functie onthoudt de vorige zwaartekracht: het filter heeft die nodig.
 * Het resultaat is null als de meting geen bruikbare versnelling bevat.
 */
export function createConverter(platform: Platform): (raw: RawReading) => SensorSample | null {
  const axes = AXES[platform];
  let filtered: { t: number; pull: Vec3 } | null = null;

  return (raw) => {
    const withGravity = completeVec3(raw.accelerationIncludingGravity);
    if (!withGravity) return null;

    const accelWithGravity = scale(withGravity, axes.accelSign);
    const measured = completeVec3(raw.acceleration);
    let accel: Vec3;

    if (measured) {
      accel = scale(measured, axes.accelSign);
    } else {
      // Zonder losse versnelling schatten we de zwaartekracht: die verandert langzaam, een ruk snel.
      // Een laagdoorlaatfilter houdt alleen het langzame deel over.
      const elapsed = filtered ? Math.max(0, raw.t - filtered.t) : 0;
      const weight = elapsed / (GRAVITY_FILTER_MS + elapsed);
      const pull: Vec3 = filtered
        ? add(filtered.pull, scale(subtract(accelWithGravity, filtered.pull), weight))
        : accelWithGravity;
      filtered = { t: raw.t, pull };
      accel = subtract(accelWithGravity, pull);
    }

    return {
      t: raw.t,
      // Een stilliggende telefoon meet de tafel die hem omhoog duwt.
      // De vloer ligt dus precies de andere kant op.
      down: normalize(subtract(accel, accelWithGravity)),
      accel,
      accelWithGravity,
      rotation: {
        x: readRotation(raw, axes.rotation.x),
        y: readRotation(raw, axes.rotation.y),
        z: readRotation(raw, axes.rotation.z),
      },
      orientation: completeOrientation(raw.orientation),
    };
  };
}

/** Ontbreekt de draaisensor, dan rekenen we met 0: geen draaiing. */
function readRotation(raw: RawReading, source: RotationSource): number {
  return (raw.rotationRate?.[source.from] ?? 0) * source.sign;
}

function completeVec3(v: RawReading['acceleration']): Vec3 | null {
  if (!v || v.x === null || v.y === null || v.z === null) return null;
  return { x: v.x, y: v.y, z: v.z };
}

function completeOrientation(o: RawReading['orientation']): Orientation | null {
  if (!o || o.alpha === null || o.beta === null || o.gamma === null) return null;
  return { alpha: o.alpha, beta: o.beta, gamma: o.gamma };
}

function add(a: Vec3, b: Vec3): Vec3 {
  return { x: a.x + b.x, y: a.y + b.y, z: a.z + b.z };
}

function subtract(a: Vec3, b: Vec3): Vec3 {
  return { x: a.x - b.x, y: a.y - b.y, z: a.z - b.z };
}

function scale(v: Vec3, factor: number): Vec3 {
  return { x: v.x * factor, y: v.y * factor, z: v.z * factor };
}

/** Maakt de lengte 1, zodat alleen de richting overblijft. */
function normalize(v: Vec3): Vec3 {
  const length = Math.hypot(v.x, v.y, v.z);
  return length === 0 ? v : scale(v, 1 / length);
}
