import type { GeoFence, Location, GeofenceDetectionResult, RiskLevel } from '../types';
import { calculateDistanceMeters } from './locationService';

/**
 * Predefined Synthetic Demo Geo-Fenced Zones for North-East India (Shillong / Meghalaya)
 * Note: Clearly labeled as DEMO RISK ZONES for prototype evaluation.
 */
export const DEMO_RISK_ZONES: GeoFence[] = [
  {
    id: 'ZONE-SAFE-01',
    name: 'DEMO SAFE ZONE: Shillong City Safe Corridor',
    type: 'safe_zone',
    riskLevel: 'LOW',
    centerLatitude: 25.5788,
    centerLongitude: 91.8933,
    radiusMeters: 800,
    description: 'Designated tourist trekking corridor with registered assistance booths and mobile mesh coverage.',
    region: 'Meghalaya',
    recommendedAction: 'Safe parameters nominal. Continue regular group movement.',
    fillColor: '#10b981', // emerald-500
    borderColor: '#047857', // emerald-700
  },
  {
    id: 'ZONE-CAUTION-02',
    name: 'DEMO CAUTION ZONE: Upper Shillong Mist & Trail Area',
    type: 'caution_zone',
    riskLevel: 'MEDIUM',
    centerLatitude: 25.5890,
    centerLongitude: 91.8820,
    radiusMeters: 900,
    description: 'Elevated ridge section prone to sudden dense fog, slippery rock trails, and reduced cellular coverage.',
    region: 'Meghalaya',
    recommendedAction: 'Maintain close member proximity (<20m) and turn on LED beacons.',
    fillColor: '#f59e0b', // amber-500
    borderColor: '#b45309', // amber-700
  },
  {
    id: 'ZONE-HIGH-RISK-03',
    name: 'DEMO RISK ZONE: Remote Mountain Route (Steep Ravine)',
    type: 'high_risk_zone',
    riskLevel: 'HIGH',
    centerLatitude: 25.5610,
    centerLongitude: 91.8740,
    radiusMeters: 1000,
    description: 'Unpaved steep gorge with rocky terrain, zero cellular reception, and flash flood sensitivity.',
    region: 'Meghalaya',
    recommendedAction: 'Proceed carefully, do not separate from group, and notify nearest forest checkpost.',
    fillColor: '#ef4444', // rose-500
    borderColor: '#b91c1c', // rose-700
  },
  {
    id: 'ZONE-RESTRICTED-04',
    name: 'DEMO RESTRICTED ZONE: Border LAC & Forest Sanctuary Buffer',
    type: 'restricted_zone',
    riskLevel: 'CRITICAL',
    centerLatitude: 25.5500,
    centerLongitude: 91.8600,
    radiusMeters: 1200,
    description: 'Sensitive border conservation sanctuary. Unauthorized tourist transit strictly prohibited.',
    region: 'Meghalaya',
    recommendedAction: 'Immediate turnaround required. ITBP / Local SDRF liaison alert triggered.',
    fillColor: '#7f1d1d', // dark red
    borderColor: '#450a0a',
  },
];

/**
 * Geo-Fencing Engine:
 * Evaluates whether a tourist coordinate falls inside any active geo-fence risk zone.
 */
export function checkTouristGeofence(location: Location): GeofenceDetectionResult {
  // Check from highest risk to lowest
  const zonesByPriority = [...DEMO_RISK_ZONES].sort((a, b) => {
    const priority: Record<RiskLevel, number> = { CRITICAL: 4, HIGH: 3, MEDIUM: 2, LOW: 1 };
    return priority[b.riskLevel] - priority[a.riskLevel];
  });

  for (const zone of zonesByPriority) {
    const distance = calculateDistanceMeters(
      location.latitude,
      location.longitude,
      zone.centerLatitude,
      zone.centerLongitude
    );

    if (distance <= zone.radiusMeters) {
      let event: GeofenceDetectionResult['event'] = 'NORMAL_PATROL';
      if (zone.riskLevel === 'CRITICAL') event = 'RESTRICTED_ZONE_ENTERED';
      else if (zone.riskLevel === 'HIGH') event = 'HIGH_RISK_ZONE_ENTERED';
      else if (zone.riskLevel === 'MEDIUM') event = 'CAUTION_ZONE_ENTERED';

      return {
        insideZone: true,
        zone,
        riskLevel: zone.riskLevel,
        distanceToCenterMeters: distance,
        event,
      };
    }
  }

  // Outside all predefined zones -> default open safe corridor
  return {
    insideZone: false,
    zone: null,
    riskLevel: 'LOW',
    distanceToCenterMeters: 0,
    event: 'ZONE_EXITED',
  };
}
