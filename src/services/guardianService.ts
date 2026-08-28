import type { 
  Tourist, 
  Group, 
  ConnectivityIncident, 
  ResponseCenter, 
  Alert, 
  LocationRecord,
  LocationSource,
  Location
} from '../types';
import { findNearestResponseCenter } from './locationService';

export const RECOVERY_WINDOW_SECONDS = 600; // 10 minutes

/**
 * Creates a Group-Wide Connectivity Loss Incident
 * when all registered members of a group are detected offline.
 */
export function createConnectivityLossIncident(
  group: Group,
  members: Tourist[],
  responseCenters: ResponseCenter[]
): ConnectivityIncident {
  const now = new Date();
  const deadline = new Date(now.getTime() + RECOVERY_WINDOW_SECONDS * 1000);

  const leadMember = members.find(m => m.id === group.leaderId || m.isLeader || m.role === 'GROUP_LEAD') || members[0];
  const lastKnownLeadLocation: Location = leadMember ? (leadMember.lastSynchronizedLocation || leadMember.lastKnownLocation) : {
    latitude: 25.578812,
    longitude: 91.893341,
    timestamp: now.toISOString(),
    placeName: 'Shillong Sector Base',
    accuracyMeters: 6.0,
    source: 'GPS' as LocationSource,
  };

  const lastKnownMemberLocations: Record<string, Location> = {};
  members.forEach(m => {
    lastKnownMemberLocations[m.id] = m.lastSynchronizedLocation || m.lastKnownLocation;
  });

  const nearestCenter = findNearestResponseCenter(
    lastKnownLeadLocation.latitude,
    lastKnownLeadLocation.longitude,
    responseCenters
  );

  return {
    incidentId: `INC-CONN-${group.id}-${Date.now().toString().slice(-4)}`,
    groupId: group.id,
    leadId: leadMember.id,
    leadName: leadMember.name,
    memberIds: members.map(m => m.id),
    detectedAt: now.toISOString(),
    memberCount: members.length,
    offlineMemberCount: members.length,
    lastKnownLeadLocation,
    lastKnownMemberLocations,
    recoveryDeadline: deadline.toISOString(),
    remainingSeconds: RECOVERY_WINDOW_SECONDS,
    status: 'MONITORING',
    nearestResponseCenter: nearestCenter,
  };
}

/**
 * Handles partial recovery when at least one member reconnects before timer expiration.
 * Cancels automatic group SOS and updates incident status.
 */
export function handleMemberReconnection(
  incident: ConnectivityIncident,
  reconnectedMember: Tourist
): ConnectivityIncident {
  return {
    ...incident,
    status: 'PARTIALLY_RESTORED',
    reconnectedMemberId: reconnectedMember.id,
    resolvedAt: new Date().toISOString(),
    offlineMemberCount: Math.max(0, incident.offlineMemberCount - 1),
  };
}

/**
 * Creates the official Automatic Group SOS Alert
 * when the 10-minute recovery window expires without any member reconnecting.
 */
export function createAutomaticGroupSosAlert(
  incident: ConnectivityIncident,
  group: Group,
  members: Tourist[],
  nearestCenter: ResponseCenter
): Alert {
  const now = new Date();
  const leadLoc = incident.lastKnownLeadLocation;

  return {
    id: `ALT-GRP-SOS-${Date.now().toString().slice(-4)}`,
    type: 'group_connectivity_sos',
    severity: 'danger',
    groupId: group.id,
    groupName: group.name,
    touristId: incident.leadId,
    touristName: incident.leadName,
    message: `🆘 AUTOMATIC GROUP SOS: All ${incident.memberCount} registered members of Group ${group.id} remained unreachable for the entire 10-minute recovery window. Last synchronized Lead position: ${leadLoc.latitude.toFixed(6)}, ${leadLoc.longitude.toFixed(6)} (${leadLoc.placeName || 'Shillong Sector'}).`,
    timestamp: now.toISOString(),
    location: leadLoc,
    status: 'active',
    authorityStatus: 'new',
    assignedArea: 'Shillong Sector',
    assignedOfficerName: 'Inspector Ananya Singh',
    nearestResponseCenter: nearestCenter,
    recommendedAction: `Route emergency alert to ${nearestCenter.name} (${nearestCenter.phone}) & dispatch Shillong Sector SDRF unit to last known coordinates: ${leadLoc.latitude.toFixed(6)}, ${leadLoc.longitude.toFixed(6)}.`,
    connectivityDetails: {
      reason: 'No registered group member restored connectivity within 10 minutes.',
      detectedAt: incident.detectedAt,
      deadlineAt: incident.recoveryDeadline,
      totalMembers: incident.memberCount,
      membersSnapshot: members.map(m => ({
        id: m.id,
        name: m.name,
        role: m.role || (m.isLeader ? 'GROUP_LEAD' : 'MEMBER'),
        lastSyncLat: (m.lastSynchronizedLocation || m.lastKnownLocation).latitude,
        lastSyncLon: (m.lastSynchronizedLocation || m.lastKnownLocation).longitude,
        lastSyncTime: (m.lastSynchronizedLocation || m.lastKnownLocation).timestamp,
        accuracy: (m.lastSynchronizedLocation || m.lastKnownLocation).accuracyMeters || 8.0,
      })),
      nearestResponseCenter: nearestCenter,
    },
  };
}

/**
 * Generates an independent 10-second location heartbeat record for an individual tourist.
 */
export function generateLocationHeartbeat(
  tourist: Tourist,
  groupId: string,
  source: LocationSource = 'GPS'
): LocationRecord {
  const now = new Date();
  const timeStr = now.toISOString().replace(/[-:T]/g, '').slice(0, 14);
  const eventId = `LOC-${tourist.id}-${timeStr}`;

  return {
    eventId,
    touristId: tourist.id,
    groupId,
    role: tourist.role || (tourist.isLeader ? 'GROUP_LEAD' : 'MEMBER'),
    latitude: tourist.lastKnownLocation.latitude,
    longitude: tourist.lastKnownLocation.longitude,
    accuracy: tourist.lastKnownLocation.accuracyMeters || 6.0,
    timestamp: now.toISOString(),
    source,
    networkStatus: tourist.networkStatus === 'offline' ? 'OFFLINE' : 'ONLINE',
  };
}
