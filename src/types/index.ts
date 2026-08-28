// Core Data Types for Smart Tourist Safety & Incident Response System (SIH 2026 - SIH26002)

export type SafetyStatus = 'safe' | 'caution' | 'danger' | 'info';

export type AlertSeverity = 'info' | 'caution' | 'danger';

export type AlertType = 
  | 'sos' 
  | 'geofence_breach' 
  | 'inactivity' 
  | 'weather' 
  | 'route_deviation' 
  | 'offline_timeout'
  | 'member_separated'
  | 'assistance_requested'
  | 'high_risk_zone_entered'
  | 'caution_zone_entered'
  | 'restricted_zone_entered'
  | 'zone_exited'
  | 'panic_offline'
  | 'group_emergency'
  | 'group_connectivity_loss'
  | 'group_connectivity_sos';

export type AlertStatus = 'active' | 'investigating' | 'resolved';

export type AuthorityAlertStatus = 'new' | 'acknowledged' | 'responding' | 'resolved';

export type RiskLevel = 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';

export type RiskZoneType = 'safe_zone' | 'caution_zone' | 'high_risk_zone' | 'restricted_zone';

export type NetworkStatus = 'online' | 'offline' | 'syncing' | 'synced';

export type UserRole = 'tourist' | 'group_lead' | 'area_officer' | 'central_admin' | 'authority';

export type GroupRole = 'GROUP_LEAD' | 'MEMBER';

export type LocationSource = 'GPS' | 'SIMULATED';

export type ServiceCategory = 
  | 'all'
  | 'police' 
  | 'hospital' 
  | 'fire_station' 
  | 'railway_station' 
  | 'medical_center' 
  | 'tourist_help' 
  | 'pharmacy' 
  | 'hotel' 
  | 'atm' 
  | 'fuel';

export interface NearbyService {
  id: string;
  name: string;
  category: ServiceCategory;
  categoryLabel: string;
  icon: string;
  latitude: number;
  longitude: number;
  phone: string;
  address: string;
  availability: string;
  isSynthetic: boolean;
  distanceMeters?: number;
}

export type OfflineEventType = 
  | 'LOCATION_UPDATE' 
  | 'STATUS_UPDATE' 
  | 'GEOFENCE_ALERT' 
  | 'GROUP_SEPARATION' 
  | 'PANIC_ALERT' 
  | 'SAFETY_SCORE_CHANGE'
  | 'GROUP_EMERGENCY'
  | 'GROUP_CONNECTIVITY_LOSS'
  | 'GROUP_CONNECTIVITY_SOS';

export interface Location {
  latitude: number;
  longitude: number;
  timestamp: string;
  placeName?: string;
  altitude?: number;
  accuracyMeters?: number;
  source?: LocationSource;
}

export interface LocationRecord {
  eventId: string;
  touristId: string;
  groupId: string;
  role: GroupRole;
  latitude: number;
  longitude: number;
  accuracy: number;
  timestamp: string;
  source: LocationSource;
  networkStatus: 'ONLINE' | 'OFFLINE';
}

export interface EmergencyContact {
  name: string;
  relation: string;
  phone: string;
}

export interface Tourist {
  id: string;
  name: string;
  nationality: string;
  emergencyContact: EmergencyContact;
  tripId: string;
  tripName?: string;
  role?: GroupRole;
  deviceSessionId?: string;
  status: SafetyStatus;
  safetyScore: number;
  lastKnownLocation: Location;
  lastSynchronizedLocation?: Location;
  lastSyncTimestamp?: string;
  currentZoneName?: string;
  avatarUrl?: string;
  phone?: string;
  email?: string;
  bloodGroup?: string;
  medicalNotes?: string;
  digitalIdHash?: string;
  validUntil?: string;
  batteryLevel?: number;
  isLeader?: boolean;
  distanceFromCenterMeters?: number;
  lastUpdateText?: string;
  statusNotes?: string;
  isSeparated?: boolean;
  networkStatus?: 'online' | 'offline';
  locationHistory?: LocationRecord[];
}

export interface ResponseCenter {
  id: string;
  name: string;
  type: 'Tourist Help Desk' | 'Police Station' | 'Emergency Response Center' | 'Medical Center';
  latitude: number;
  longitude: number;
  area: string;
  availability: string;
  phone: string;
  distanceMeters?: number;
}

export type ConnectivityIncidentStatus = 
  | 'MONITORING' 
  | 'PARTIALLY_RESTORED' 
  | 'RESOLVED' 
  | 'ESCALATED_SOS';

export interface ConnectivityIncident {
  incidentId: string;
  groupId: string;
  leadId: string;
  leadName: string;
  memberIds: string[];
  detectedAt: string;
  memberCount: number;
  offlineMemberCount: number;
  lastKnownLeadLocation: Location;
  lastKnownMemberLocations: Record<string, Location>;
  recoveryDeadline: string;
  remainingSeconds: number;
  status: ConnectivityIncidentStatus;
  nearestResponseCenter?: ResponseCenter;
  reconnectedMemberId?: string;
  resolvedAt?: string;
  sosTriggeredAt?: string;
}

export interface ItineraryItem {
  day: number;
  title: string;
  location: string;
  description: string;
  status: 'completed' | 'in_progress' | 'upcoming';
}

export interface Trip {
  id: string;
  name: string;
  destination: string;
  region: string;
  startDate: string;
  endDate: string;
  groupId: string;
  maxMembers: number;
  emergencyContact: string;
  status: 'active' | 'upcoming' | 'completed';
  itinerary: ItineraryItem[];
}

export interface GroupCenter {
  latitude: number;
  longitude: number;
  placeName: string;
  radiusMeters: number;
}

export interface Group {
  id: string;
  name: string;
  tripName: string;
  destination: string;
  region: string;
  memberIds: string[];
  members?: Tourist[];
  safetyScore: number;
  status: SafetyStatus;
  leaderId: string;
  leaderName: string;
  createdAt: string;
  lastSyncTimestamp: string;
  activeGeoFenceId?: string;
  plannedRoute?: string;
  beaconStatus?: 'active' | 'offline_mesh' | 'inactive';
  groupCenter?: GroupCenter;
  lastUpdateText?: string;
  connectivityStatus?: 'ONLINE' | 'PARTIAL' | 'TOTAL_LOSS' | 'SOS_ESCALATED';
}

export interface Alert {
  id: string;
  type: AlertType;
  severity: AlertSeverity;
  touristId?: string;
  touristName?: string;
  groupId?: string;
  groupName?: string;
  zoneId?: string;
  zoneName?: string;
  riskLevel?: RiskLevel;
  recommendedAction?: string;
  message: string;
  timestamp: string;
  location: Location;
  status: AlertStatus;
  authorityStatus?: AuthorityAlertStatus;
  acknowledgedAt?: string;
  respondingAt?: string;
  responderUnit?: string;
  resolvedAt?: string;
  actionNotes?: string;
  isOfflineQueued?: boolean;
  isSyncedFromOffline?: boolean;
  syncedAt?: string;
  assignedArea?: string;
  assignedOfficerName?: string;
  nearestResponseCenter?: ResponseCenter;
  connectivityDetails?: Record<string, any>;
}

export interface IncidentTimelineItem {
  id: string;
  timestamp: string;
  timeString: string;
  title: string;
  description: string;
  severity: 'info' | 'caution' | 'danger' | 'success';
  touristId?: string;
  touristName?: string;
  groupId?: string;
  iconType: 'caution_zone' | 'separation' | 'score_change' | 'high_risk' | 'panic' | 'acknowledged' | 'responding' | 'resolved' | 'synced';
}

export interface AuditBlock {
  sequence: number;
  eventId: string;
  timestamp: string;
  timeString: string;
  eventType: string;
  touristId: string;
  groupId: string;
  payloadSummary: string;
  previousHash: string;
  currentHash: string;
  isTampered?: boolean;
}

export interface AuditVerificationResult {
  isValid: boolean;
  totalBlocks: number;
  verifiedBlocks: number;
  tamperedBlockIndex?: number;
  message: string;
  timestamp: string;
}

export interface GeoFence {
  id: string;
  name: string;
  type: RiskZoneType;
  riskLevel: RiskLevel;
  centerLatitude: number;
  centerLongitude: number;
  radiusMeters: number;
  polygon?: [number, number][];
  description: string;
  region: string;
  recommendedAction?: string;
  fillColor: string;
  borderColor: string;
}

export interface GeofenceDetectionResult {
  insideZone: boolean;
  zone: GeoFence | null;
  riskLevel: RiskLevel;
  distanceToCenterMeters: number;
  event: 
    | 'CAUTION_ZONE_ENTERED' 
    | 'HIGH_RISK_ZONE_ENTERED' 
    | 'RESTRICTED_ZONE_ENTERED' 
    | 'ZONE_EXITED' 
    | 'NORMAL_PATROL';
}

export interface SafetyScoreFactor {
  category: string;
  scoreDeduction: number;
  impact: 'positive' | 'neutral' | 'negative';
  description: string;
  badge: string;
}

export interface SafetyScoreDetails {
  overallScore: number;
  status: SafetyStatus;
  factors: SafetyScoreFactor[];
  lastCalculated: string;
  calculationSummary: string;
}

export interface OfflineEvent {
  id: string;
  type: OfflineEventType;
  touristId: string;
  touristName?: string;
  groupId: string;
  timestamp: string;
  location: Location;
  payload: Record<string, any>;
  status: 'pending' | 'syncing' | 'synced' | 'failed';
  createdAt: string;
  syncedAt?: string;
  errorMessage?: string;
}

export interface SyncProgress {
  total: number;
  current: number;
  percentage: number;
  statusText: string;
}

export interface OfflineQueueStats {
  pendingCount: number;
  syncedCount: number;
  failedCount: number;
  totalCount: number;
  lastSyncedAt?: string;
}

export interface AuthorityDashboardStats {
  activeGroups: number;
  activeTourists: number;
  activeAlerts: number;
  highRiskGroups: number;
  resolvedIncidentsToday: number;
  offlineDevicesCount: number;
}

export interface AreaOfficer {
  id: string;
  name: string;
  badgeNumber: string;
  assignedArea: string;
  status: 'active' | 'responding' | 'off_duty';
  activeIncidentsCount: number;
  phone: string;
  lastActivity: string;
}

export interface SectorInfo {
  id: string;
  name: string;
  region: string;
  status: SafetyStatus;
  activeGroups: number;
  activeTourists: number;
  assignedOfficerName: string;
  badgeNumber: string;
  lastTelemetry: string;
}

export type DemoSimulationAction = 
  | 'normal' 
  | 'separated' 
  | 'caution_zone' 
  | 'high_risk_zone' 
  | 'restricted_zone' 
  | 'assistance' 
  | 'emergency' 
  | 'simulate_offline'
  | 'restore_network'
  | 'generate_offline_events'
  | 'reset_offline_demo'
  | 'reset';

export interface UserSession {
  role: UserRole;
  id: string;
  name: string;
  groupId?: string;
  assignedArea?: string;
  badgeNumber?: string;
  isLoggedIn: boolean;
}
