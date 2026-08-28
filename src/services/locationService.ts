import type { GroupCenter, Tourist, ResponseCenter } from '../types';

/**
 * Validates whether latitude and longitude are within standard geographical boundaries.
 * Latitude range: -90 to +90
 * Longitude range: -180 to +180
 */
export function isValidCoordinate(latitude: number, longitude: number): boolean {
  if (typeof latitude !== 'number' || typeof longitude !== 'number') return false;
  if (isNaN(latitude) || isNaN(longitude)) return false;
  return latitude >= -90 && latitude <= 90 && longitude >= -180 && longitude <= 180;
}

/**
 * Calculates geographic distance in meters between two coordinates using the Haversine formula.
 */
export function calculateDistanceMeters(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  if (!isValidCoordinate(lat1, lon1) || !isValidCoordinate(lat2, lon2)) {
    return 0;
  }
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
      latitude: 25.578812,
      longitude: 91.893341,
      placeName: 'Shillong Central Hub (NER)',
      radiusMeters: defaultRadiusMeters,
    };
  }

  const sumLat = tourists.reduce((sum, t) => sum + t.lastKnownLocation.latitude, 0);
  const sumLon = tourists.reduce((sum, t) => sum + t.lastKnownLocation.longitude, 0);

  return {
    latitude: Number((sumLat / tourists.length).toFixed(6)),
    longitude: Number((sumLon / tourists.length).toFixed(6)),
    placeName: 'Shillong Group Center Perimeter',
    radiusMeters: defaultRadiusMeters,
  };
}

/**
 * Finds the nearest response center (Police Station, Help Desk, Hospital, SDRF)
 * from given latitude and longitude.
 */
export function findNearestResponseCenter(
  latitude: number,
  longitude: number,
  centers: ResponseCenter[]
): ResponseCenter & { distanceMeters: number } {
  if (!centers || centers.length === 0) {
    return {
      id: 'RC-DEFAULT',
      name: 'Shillong Central Help Desk',
      type: 'Tourist Help Desk',
      latitude: 25.576890,
      longitude: 91.891230,
      area: 'Shillong Sector',
      availability: '24/7',
      phone: '+91 364 222 4933',
      distanceMeters: 450,
    };
  }

  let nearest = centers[0];
  let minDistance = calculateDistanceMeters(latitude, longitude, nearest.latitude, nearest.longitude);

  for (let i = 1; i < centers.length; i++) {
    const dist = calculateDistanceMeters(latitude, longitude, centers[i].latitude, centers[i].longitude);
    if (dist < minDistance) {
      minDistance = dist;
      nearest = centers[i];
    }
  }

  return {
    ...nearest,
    distanceMeters: minDistance,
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
 * Synthetic High-Precision Coordinate Presets for 5 Registered Members in Shillong / Meghalaya
 */
export const SYNTHETIC_COORDINATES = {
  SHILLONG_CENTER: { latitude: 25.578812, longitude: 91.893341, placeName: 'Shillong Central Group Hub' },
  T001_AARAV_LEAD: { latitude: 25.578812, longitude: 91.893341, placeName: 'Shillong Ridge Trail, Meghalaya', altitude: 1496, accuracyMeters: 6.0 },
  T002_RIYA_MEMBER: { latitude: 25.579102, longitude: 91.894020, placeName: 'Ward Lake North Path, Shillong', altitude: 1490, accuracyMeters: 8.0 },
  T003_KABIR_MEMBER: { latitude: 25.577921, longitude: 91.892711, placeName: 'Elephant Falls Entry Route, Shillong', altitude: 1502, accuracyMeters: 5.0 },
  T004_NEHA_MEMBER: { latitude: 25.580103, longitude: 91.895102, placeName: 'Botanical Garden Path, Shillong', altitude: 1494, accuracyMeters: 7.0 },
  T005_ADITYA_MEMBER: { latitude: 25.578411, longitude: 91.894502, placeName: 'Police Bazaar South Link, Shillong', altitude: 1488, accuracyMeters: 9.0 },
  
  // Separation & Hazard coordinates
  KABIR_SHAH_SEPARATED: { latitude: 25.568014, longitude: 91.884022, placeName: 'Outer Ridge Trail (1.25 km Away)', altitude: 1420, accuracyMeters: 8.0 },
  KABIR_SHAH_CAUTION_ZONE: { latitude: 25.589045, longitude: 91.882012, placeName: 'Upper Shillong High-Mist Forest Zone', altitude: 1610, accuracyMeters: 10.0 },
  KABIR_SHAH_HIGH_RISK_ZONE: { latitude: 25.561012, longitude: 91.874050, placeName: 'Remote Mountain Route (Steep Ravine)', altitude: 1320, accuracyMeters: 12.0 },
  KABIR_SHAH_RESTRICTED_ZONE: { latitude: 25.550011, longitude: 91.860040, placeName: 'Restricted Forest & LAC Corridor Buffer', altitude: 1250, accuracyMeters: 15.0 },
};
