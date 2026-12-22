export type Vec3 = { x: number; y: number; z: number };

/** Stand van de telefoon in graden, zoals de browser die meldt. */
export type Orientation = { alpha: number; beta: number; gamma: number };

/** De browser mag losse waarden weglaten: dan staat er null. */
type Nullable<T> = { [K in keyof T]: T[K] | null };

/** Precies wat de browser meldt, zonder iets om te rekenen. */
export interface RawReading {
  t: number; // ms
  acceleration: Nullable<Vec3> | null;
  accelerationIncludingGravity: Nullable<Vec3> | null;
  rotationRate: Nullable<Orientation> | null;
  orientation: Nullable<Orientation> | null;
}

/**
 * Eén meting in een vast formaat, gelijk op Android en iPhone.
 * Assen: x naar rechts, y naar de bovenkant van de telefoon, z uit het scherm naar jou toe.
 */
export interface SensorSample {
  t: number; // ms
  down: Vec3; // richting van de vloer, lengte 1
  accel: Vec3; // m/s², zonder zwaartekracht
  accelWithGravity: Vec3; // m/s², plat op tafel met het scherm omhoog is z ongeveer +9,8
  rotation: Vec3; // °/s rond x, y en z
  orientation: Orientation | null; // null als de browser geen stand meldt
}
