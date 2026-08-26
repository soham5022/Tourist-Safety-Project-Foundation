import type { Alert, Tourist, GeoFence, Location } from '../types';

export function createGeofenceAlert(
  tourist: Tourist,
  zone: GeoFence,
  event: 'HIGH_RISK_ZONE_ENTERED' | 'RESTRICTED_ZONE_ENTERED' | 'CAUTION_ZONE_ENTERED'
): Alert {
  const isCritical = event === 'RESTRICTED_ZONE_ENTERED';
  const isHigh = event === 'HIGH_RISK_ZONE_ENTERED';

  const alertId = `ALT-GEO-${Date.now().toString().slice(-4)}`;

  return {
    id: alertId,
    type: isCritical ? 'restricted_zone_entered' : isHigh ? 'high_risk_zone_entered' : 'caution_zone_entered',
    severity: isCritical ? 'danger' : isHigh ? 'danger' : 'caution',
    touristId: tourist.id,
    touristName: tourist.name,
    groupId: tourist.tripId,
    groupName: tourist.tripName || 'Group Trip',
    zoneId: zone.id,
    zoneName: zone.name,
    riskLevel: zone.riskLevel,
    recommendedAction: zone.recommendedAction || 'Proceed carefully and remain with your group.',
    message: isCritical
      ? `RESTRICTED ZONE BREACH: ${tourist.name} entered ${zone.name}. Risk Level: CRITICAL. Recommended Action: ${zone.recommendedAction}`
      : isHigh
      ? `HIGH-RISK ZONE DETECTED: ${tourist.name} has entered "${zone.name}". Risk Level: HIGH. Recommended Action: ${zone.recommendedAction}`
      : `CAUTION ADVISORY: ${tourist.name} is navigating ${zone.name}. Reduced visibility / mist warning.`,
    timestamp: new Date().toISOString(),
    location: tourist.lastKnownLocation,
    status: 'active',
    actionNotes: isCritical
      ? 'Automated ITBP/SDRF liaison beacon dispatched via local repeater.'
      : 'Notified group leader and logged in incident queue.',
  };
}

export function createSeparationAlert(
  tourist: Tourist,
  distanceMeters: number,
  location: Location
): Alert {
  return {
    id: `ALT-SEP-${Date.now().toString().slice(-4)}`,
    type: 'member_separated',
    severity: distanceMeters > 1000 ? 'danger' : 'caution',
    touristId: tourist.id,
    touristName: tourist.name,
    groupId: tourist.tripId,
    groupName: tourist.tripName || 'Group Trip',
    message: `GROUP MEMBER SEPARATION: ${tourist.name} is ${(distanceMeters / 1000).toFixed(1)} km away from the group center (Threshold: 500m).`,
    timestamp: new Date().toISOString(),
    location,
    status: 'active',
    actionNotes: 'Triggered relative peer separation alert on leader dashboard.',
  };
}

export function createZoneExitedAlert(
  tourist: Tourist,
  zoneName: string,
  location: Location
): Alert {
  return {
    id: `ALT-EXT-${Date.now().toString().slice(-4)}`,
    type: 'zone_exited',
    severity: 'info',
    touristId: tourist.id,
    touristName: tourist.name,
    groupId: tourist.tripId,
    groupName: tourist.tripName || 'Group Trip',
    message: `ZONE EXITED: ${tourist.name} safely departed ${zoneName} and returned to the normal corridor.`,
    timestamp: new Date().toISOString(),
    location,
    status: 'resolved',
    resolvedAt: new Date().toISOString(),
    actionNotes: 'Safety parameters returned to normal.',
  };
}
