import type { GroupCenter, Tourist } from '../types';

/**
 * Calculates geographic distance in meters between two coordinates using the Haversine formula.
 */
export function calculateDistanceMeters(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  const R = 6371000; // Earth radius in meters
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return Math.round(R * c);
}

/**
 * Calculates the dynamic center point of all active group members.
 */
export function calculateGroupCenter(tourists: Tourist[], defaultRadiusMeters = 500): GroupCenter {
  if (!tourists || tourists.length === 0) {
    return {
      latitude: 25.5788,
      longitude: 91.8933,
      placeName: 'Shillong Central Hub (NER)',
      radiusMeters: defaultRadiusMeters,
    };
  }

  const sumLat = tourists.reduce((sum, t) => sum + t.lastKnownLocation.latitude, 0);
  const sumLon = tourists.reduce((sum, t) => sum + t.lastKnownLocation.longitude, 0);

  return {
    latitude: Number((sumLat / tourists.length).toFixed(5)),
    longitude: Number((sumLon / tourists.length).toFixed(5)),
    placeName: 'Shillong Group Center Perimeter',
    radiusMeters: defaultRadiusMeters,
  };
}

export type SeparationStatus = 'NORMAL' | 'CAUTION' | 'SEPARATED';

/**
 * Evaluates group separation based on distance threshold.
 * Rules:
 * - <= 500m: NORMAL
 * - > 500m && <= 1000m: CAUTION
 * - > 1000m: SEPARATED
 */
export function evaluateSeparation(distanceMeters: number): {
  status: SeparationStatus;
  isSeparated: boolean;
  message: string;
} {
  if (distanceMeters <= 500) {
    return {
      status: 'NORMAL',
      isSeparated: false,
      message: 'Within normal group perimeter (<= 500m)',
    };
  }
  if (distanceMeters <= 1000) {
    return {
      status: 'CAUTION',
      isSeparated: true,
      message: `Caution: Distance is ${distanceMeters}m from group center (Threshold: 500m)`,
    };
  }
  return {
    status: 'SEPARATED',
    isSeparated: true,
    message: `Warning: Member separated by ${(distanceMeters / 1000).toFixed(1)} km from group center`,
  };
}

/**
 * Synthetic Coordinate Presets for Shillong / Meghalaya Demonstrations
 */
export const SYNTHETIC_COORDINATES = {
  SHILLONG_CENTER: { latitude: 25.5788, longitude: 91.8933, placeName: 'Shillong Central Group Hub' },
  AARAV_SHARMA_DEFAULT: { latitude: 25.5795, longitude: 91.8940, placeName: 'Shillong Ridge Trail, Meghalaya', altitude: 1496 },
  RIYA_PATIL_DEFAULT: { latitude: 25.5778, longitude: 91.8942, placeName: 'Ward Lake North Path, Shillong', altitude: 1490 },
  KABIR_SHAH_DEFAULT: { latitude: 25.5774, longitude: 91.8920, placeName: 'Elephant Falls Entry Route, Shillong', altitude: 1502 },
  KABIR_SHAH_SEPARATED: { latitude: 25.5680, longitude: 91.8840, placeName: 'Outer Ridge Trail (1.25 km Away)', altitude: 1420 },
  KABIR_SHAH_CAUTION_ZONE: { latitude: 25.5890, longitude: 91.8820, placeName: 'Upper Shillong High-Mist Forest Zone', altitude: 1610 },
  KABIR_SHAH_HIGH_RISK_ZONE: { latitude: 25.5610, longitude: 91.8740, placeName: 'Remote Mountain Route (Steep Ravine)', altitude: 1320 },
  KABIR_SHAH_RESTRICTED_ZONE: { latitude: 25.5500, longitude: 91.8600, placeName: 'Restricted Forest & LAC Corridor Buffer', altitude: 1250 },
};
