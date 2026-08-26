import type { 
  Group, 
  Tourist, 
  Alert, 
  IncidentTimelineItem, 
  AuthorityDashboardStats 
} from '../types';
import { MOCK_TOURISTS, MOCK_GROUPS } from '../data/mockData';

// 12 Realistic Synthetic Groups across North-East Region
export const INITIAL_AUTHORITY_GROUPS: Group[] = [
  {
    ...MOCK_GROUPS[0],
    id: 'NER-1024',
    name: 'Meghalaya Adventure Group',
    tripName: 'Meghalaya 4-Day Ridge Explorer',
    destination: 'Shillong & Cherrapunji',
    region: 'Meghalaya (NER)',
    safetyScore: 51,
    status: 'danger',
    memberIds: ['T-001', 'T-002', 'T-003'],
    lastUpdateText: 'Just now',
  },
  {
    ...MOCK_GROUPS[1],
    id: 'NER-1051',
    name: 'North East Explorer Group',
    tripName: 'Kaziranga & Khasi Hills Safari',
    destination: 'Kaziranga & Shillong',
    region: 'Assam & Meghalaya',
    safetyScore: 88,
    status: 'safe',
    memberIds: ['T-004', 'T-005', 'T-006', 'T-007', 'T-008'],
    lastUpdateText: '2 min ago',
  },
  {
    id: 'NER-1088',
    name: 'Dawki River Expedition',
    tripName: 'Umngot River & Living Root Bridges',
    destination: 'Dawki & Mawlynnong',
    region: 'Meghalaya',
    safetyScore: 94,
    status: 'safe',
    leaderId: 'T-009',
    leaderName: 'Vikram Sengupta',
    createdAt: '2026-08-24T09:00:00Z',
    lastSyncTimestamp: '2026-08-26T08:15:00Z',
    memberIds: ['T-009', 'T-010', 'T-011', 'T-012'],
    lastUpdateText: '5 min ago',
  },
  {
    id: 'NER-1102',
    name: 'Cherrapunji Waterfalls Trek',
    tripName: 'Nohkalikai & Wei Sawdong Circuit',
    destination: 'Sohra (Cherrapunji)',
    region: 'Meghalaya',
    safetyScore: 68,
    status: 'caution',
    leaderId: 'T-013',
    leaderName: 'Ananya Deshmukh',
    createdAt: '2026-08-25T07:30:00Z',
    lastSyncTimestamp: '2026-08-26T08:20:00Z',
    memberIds: ['T-013', 'T-014', 'T-015'],
    lastUpdateText: '1 min ago',
  },
  {
    id: 'NER-1145',
    name: 'Tawang Valley High-Pass',
    tripName: 'Sela Pass & Monastery Circuit',
    destination: 'Tawang',
    region: 'Arunachal Pradesh',
    safetyScore: 48,
    status: 'danger',
    leaderId: 'T-016',
    leaderName: 'Arjun Nair',
    createdAt: '2026-08-23T11:00:00Z',
    lastSyncTimestamp: '2026-08-26T08:10:00Z',
    memberIds: ['T-016', 'T-017', 'T-018', 'T-019'],
    lastUpdateText: '4 min ago',
  },
  {
    id: 'NER-1180',
    name: 'Dzukou Valley Trekkers',
    tripName: 'Dzukou Lily & Sanctuary Trail',
    destination: 'Kohima & Dzukou',
    region: 'Nagaland',
    safetyScore: 91,
    status: 'safe',
    leaderId: 'T-020',
    leaderName: 'Rohan Mehta',
    createdAt: '2026-08-24T06:00:00Z',
    lastSyncTimestamp: '2026-08-26T08:25:00Z',
    memberIds: ['T-020', 'T-021', 'T-022', 'T-023', 'T-024'],
    lastUpdateText: '3 min ago',
  },
  {
    id: 'NER-1215',
    name: 'Majuli Island Heritage Tour',
    tripName: 'Brahmaputra Satra & Pottery Trail',
    destination: 'Majuli',
    region: 'Assam',
    safetyScore: 96,
    status: 'safe',
    leaderId: 'T-025',
    leaderName: 'Sneha Roy',
    createdAt: '2026-08-25T10:00:00Z',
    lastSyncTimestamp: '2026-08-26T08:28:00Z',
    memberIds: ['T-025', 'T-026', 'T-027'],
    lastUpdateText: 'Just now',
  },
  {
    id: 'NER-1240',
    name: 'Ziro Music & Valley Camp',
    tripName: 'Apatani Cultural Trail',
    destination: 'Ziro Valley',
    region: 'Arunachal Pradesh',
    safetyScore: 85,
    status: 'safe',
    leaderId: 'T-028',
    leaderName: 'Karan Johar',
    createdAt: '2026-08-24T14:00:00Z',
    lastSyncTimestamp: '2026-08-26T08:05:00Z',
    memberIds: ['T-028', 'T-029', 'T-030', 'T-031'],
    lastUpdateText: '6 min ago',
  },
  {
    id: 'NER-1275',
    name: 'Loktak Lake Eco-Tourists',
    tripName: 'Phumdis & Keibul Lamjao Park',
    destination: 'Moirang / Loktak',
    region: 'Manipur',
    safetyScore: 92,
    status: 'safe',
    leaderId: 'T-032',
    leaderName: 'Pooja Hegde',
    createdAt: '2026-08-25T08:45:00Z',
    lastSyncTimestamp: '2026-08-26T08:26:00Z',
    memberIds: ['T-032', 'T-033', 'T-034', 'T-035'],
    lastUpdateText: '2 min ago',
  },
  {
    id: 'NER-1310',
    name: 'Unakoti Rock Heritage Trek',
    tripName: 'Shaivite Rock Sculptures',
    destination: 'Kailashahar',
    region: 'Tripura',
    safetyScore: 89,
    status: 'safe',
    leaderId: 'T-036',
    leaderName: 'Debjit Paul',
    createdAt: '2026-08-24T12:30:00Z',
    lastSyncTimestamp: '2026-08-26T08:18:00Z',
    memberIds: ['T-036', 'T-037', 'T-038'],
    lastUpdateText: '8 min ago',
  },
  {
    id: 'NER-1345',
    name: 'Nameri Rafting & Angling',
    tripName: 'Jia Bhoroli River & Forest Trek',
    destination: 'Nameri National Park',
    region: 'Assam',
    safetyScore: 95,
    status: 'safe',
    leaderId: 'T-039',
    leaderName: 'Manish Verma',
    createdAt: '2026-08-25T09:15:00Z',
    lastSyncTimestamp: '2026-08-26T08:29:00Z',
    memberIds: ['T-039', 'T-040', 'T-041', 'T-042', 'T-043'],
    lastUpdateText: 'Just now',
  },
  {
    id: 'NER-1380',
    name: 'Mawlynnong Cleanest Village Walk',
    tripName: 'Riwai Root Bridge & Balancing Rock',
    destination: 'Mawlynnong',
    region: 'Meghalaya',
    safetyScore: 97,
    status: 'safe',
    leaderId: 'T-044',
    leaderName: 'Sunita Rao',
    createdAt: '2026-08-26T06:00:00Z',
    lastSyncTimestamp: '2026-08-26T08:30:00Z',
    memberIds: ['T-044', 'T-045', 'T-046', 'T-047', 'T-048'],
    lastUpdateText: 'Just now',
  },
];

// Generate 48 Synthetic Tourists across North-East Sectors
export const INITIAL_AUTHORITY_TOURISTS: Tourist[] = [
  ...MOCK_TOURISTS,
  {
    id: 'T-004',
    name: 'Deepak Bora',
    nationality: 'Indian',
    tripId: 'NER-1051',
    status: 'safe',
    safetyScore: 90,
    networkStatus: 'online',
    lastKnownLocation: { latitude: 26.5775, longitude: 93.1711, placeName: 'Kaziranga Central Range, Assam', timestamp: '2026-08-26T08:20:00Z' },
    emergencyContact: { name: 'Mridul Bora', relation: 'Brother', phone: '+91 98640 11223' },
    validUntil: '2026-08-30',
    digitalIdHash: 'DID:ASTRA:NER:9048-DB44',
    lastUpdateText: '2 min ago',
  },
  {
    id: 'T-005',
    name: 'Jahnavi Saikia',
    nationality: 'Indian',
    tripId: 'NER-1051',
    status: 'safe',
    safetyScore: 88,
    networkStatus: 'online',
    lastKnownLocation: { latitude: 26.5780, longitude: 93.1720, placeName: 'Bagori Range, Kaziranga', timestamp: '2026-08-26T08:20:00Z' },
    emergencyContact: { name: 'Dhiren Saikia', relation: 'Father', phone: '+91 98640 44556' },
    validUntil: '2026-08-30',
    digitalIdHash: 'DID:ASTRA:NER:9049-JS88',
    lastUpdateText: '2 min ago',
  },
  {
    id: 'T-006',
    name: 'Michael Evans',
    nationality: 'United Kingdom',
    tripId: 'NER-1051',
    status: 'safe',
    safetyScore: 92,
    networkStatus: 'online',
    lastKnownLocation: { latitude: 26.5790, longitude: 93.1705, placeName: 'Kohora Lodge Area, Assam', timestamp: '2026-08-26T08:21:00Z' },
    emergencyContact: { name: 'Sarah Evans', relation: 'Spouse', phone: '+44 7700 900123' },
    validUntil: '2026-08-30',
    digitalIdHash: 'DID:ASTRA:NER:9050-ME92',
    lastUpdateText: '3 min ago',
  },
  {
    id: 'T-007',
    name: 'Tanya Roy',
    nationality: 'Indian',
    tripId: 'NER-1051',
    status: 'safe',
    safetyScore: 86,
    networkStatus: 'online',
    lastKnownLocation: { latitude: 26.5765, longitude: 93.1730, placeName: 'Kaziranga Watchtower', timestamp: '2026-08-26T08:19:00Z' },
    emergencyContact: { name: 'Bimal Roy', relation: 'Father', phone: '+91 98300 77889' },
    validUntil: '2026-08-30',
    digitalIdHash: 'DID:ASTRA:NER:9051-TR86',
    lastUpdateText: '4 min ago',
  },
  {
    id: 'T-008',
    name: 'Pranab Das',
    nationality: 'Indian',
    tripId: 'NER-1051',
    status: 'caution',
    safetyScore: 74,
    networkStatus: 'online',
    lastKnownLocation: { latitude: 26.5740, longitude: 93.1750, placeName: 'Outer Buffer Boundary, Kaziranga', timestamp: '2026-08-26T08:18:00Z' },
    emergencyContact: { name: 'Gita Das', relation: 'Mother', phone: '+91 94350 22334' },
    validUntil: '2026-08-30',
    digitalIdHash: 'DID:ASTRA:NER:9052-PD74',
    lastUpdateText: '5 min ago',
  },
  {
    id: 'T-009',
    name: 'Vikram Sengupta',
    nationality: 'Indian',
    tripId: 'NER-1088',
    status: 'safe',
    safetyScore: 94,
    networkStatus: 'online',
    lastKnownLocation: { latitude: 25.1833, longitude: 92.0167, placeName: 'Umngot River Banks, Dawki', timestamp: '2026-08-26T08:24:00Z' },
    emergencyContact: { name: 'Sujata Sengupta', relation: 'Mother', phone: '+91 98311 33445' },
    validUntil: '2026-08-31',
    digitalIdHash: 'DID:ASTRA:NER:9053-VS94',
    lastUpdateText: '5 min ago',
  },
  {
    id: 'T-016',
    name: 'Arjun Nair',
    nationality: 'Indian',
    tripId: 'NER-1145',
    status: 'danger',
    safetyScore: 48,
    networkStatus: 'offline',
    lastKnownLocation: { latitude: 27.5861, longitude: 91.8667, placeName: 'Sela Pass High-Altitude Corridor', timestamp: '2026-08-26T08:10:00Z' },
    emergencyContact: { name: 'Lakshmi Nair', relation: 'Spouse', phone: '+91 94470 55667' },
    validUntil: '2026-08-30',
    digitalIdHash: 'DID:ASTRA:NER:9060-AN48',
    lastUpdateText: '4 min ago',
  },
];

// Priority Alerts Queue with 4-Stage Response Lifecycle
export const INITIAL_AUTHORITY_ALERTS: Alert[] = [
  {
    id: 'ALT-SOS-099',
    type: 'sos',
    severity: 'danger',
    touristId: 'T-003',
    touristName: 'Kabir Shah',
    groupId: 'NER-1024',
    groupName: 'Meghalaya Adventure Group',
    message: 'EMERGENCY SOS: Help requested by Kabir Shah on Shillong Ridge Trail. Severe gradient & low telemetry.',
    timestamp: new Date(Date.now() - 2 * 60 * 1000).toISOString(),
    location: { latitude: 25.5610, longitude: 91.8740, placeName: 'Remote Mountain Route (Steep Ravine), Meghalaya', timestamp: new Date().toISOString() },
    status: 'active',
    authorityStatus: 'new',
    recommendedAction: 'Dispatch SDRF Mobile Unit #4 from Shillong Central Police Post.',
  },
  {
    id: 'ALT-GEO-042',
    type: 'high_risk_zone_entered',
    severity: 'danger',
    touristId: 'T-008',
    touristName: 'Pranab Das',
    groupId: 'NER-1051',
    groupName: 'North East Explorer Group',
    message: 'HIGH-RISK ZONE BREACH: Tourist entered Kaziranga Elephant Migration Route without ranger escort.',
    timestamp: new Date(Date.now() - 5 * 60 * 1000).toISOString(),
    location: { latitude: 26.5740, longitude: 93.1750, placeName: 'Kaziranga Corridor Sector 4', timestamp: new Date().toISOString() },
    status: 'active',
    authorityStatus: 'acknowledged',
    acknowledgedAt: new Date(Date.now() - 3 * 60 * 1000).toISOString(),
    recommendedAction: 'Notify Forest Ranger Outpost #2 to divert tourist back to safe safari line.',
  },
  {
    id: 'ALT-SEP-029',
    type: 'member_separated',
    severity: 'caution',
    touristId: 'T-003',
    touristName: 'Kabir Shah',
    groupId: 'NER-1024',
    groupName: 'Meghalaya Adventure Group',
    message: 'GROUP SEPARATION: Kabir Shah is 1.25 km from group center (Threshold: 500m).',
    timestamp: new Date(Date.now() - 8 * 60 * 1000).toISOString(),
    location: { latitude: 25.5680, longitude: 91.8840, placeName: 'Outer Ridge Trail, Shillong', timestamp: new Date().toISOString() },
    status: 'active',
    authorityStatus: 'new',
    recommendedAction: 'Send group guide proximity beacon alert via BLE repeater.',
  },
  {
    id: 'ALT-AST-015',
    type: 'assistance_requested',
    severity: 'caution',
    touristId: 'T-013',
    touristName: 'Ananya Deshmukh',
    groupId: 'NER-1102',
    groupName: 'Cherrapunji Waterfalls Trek',
    message: 'ASSISTANCE REQUESTED: Tourist flagged trail fatigue near Nohkalikai stepped slope.',
    timestamp: new Date(Date.now() - 12 * 60 * 1000).toISOString(),
    location: { latitude: 25.2750, longitude: 91.6850, placeName: 'Nohkalikai Falls Lower Stairs, Sohra', timestamp: new Date().toISOString() },
    status: 'active',
    authorityStatus: 'responding',
    respondingAt: new Date(Date.now() - 6 * 60 * 1000).toISOString(),
    responderUnit: 'Sohra Tourism Patrol Unit #1',
    recommendedAction: 'Station guide to assist tourist ascent to main viewpoint resthouse.',
  },
  {
    id: 'ALT-OFF-007',
    type: 'high_risk_zone_entered',
    severity: 'danger',
    touristId: 'T-003',
    touristName: 'Kabir Shah',
    groupId: 'NER-1024',
    groupName: 'Meghalaya Adventure Group',
    message: 'HIGH-RISK ZONE DETECTED: Remote Mountain Route (Steep Ravine). Synced from offline device.',
    timestamp: new Date(Date.now() - 15 * 60 * 1000).toISOString(),
    location: { latitude: 25.5610, longitude: 91.8740, placeName: 'Remote Mountain Route, Meghalaya', timestamp: new Date().toISOString() },
    status: 'active',
    authorityStatus: 'acknowledged',
    isSyncedFromOffline: true,
    syncedAt: new Date(Date.now() - 2 * 60 * 1000).toISOString(),
    actionNotes: '3 events received after tourist device reconnected to NER relay.',
  }
];

// Chronological Incident Timeline History
export const INITIAL_INCIDENT_TIMELINE: IncidentTimelineItem[] = [
  {
    id: 'INC-TL-001',
    timestamp: '2026-08-26T08:25:00Z',
    timeString: '14:25',
    title: 'Tourist T-003 entered caution zone',
    description: 'Kabir Shah moved into Upper Shillong Mist & Trail Corridor. Visibility dropped to 40 meters.',
    severity: 'caution',
    touristId: 'T-003',
    touristName: 'Kabir Shah',
    groupId: 'NER-1024',
    iconType: 'caution_zone',
  },
  {
    id: 'INC-TL-002',
    timestamp: '2026-08-26T08:27:00Z',
    timeString: '14:27',
    title: 'Tourist T-003 moved 650m from group center',
    description: 'Separation threshold breached (>500m). Proximity advisory triggered on tourist mobile client.',
    severity: 'caution',
    touristId: 'T-003',
    touristName: 'Kabir Shah',
    groupId: 'NER-1024',
    iconType: 'separation',
  },
  {
    id: 'INC-TL-003',
    timestamp: '2026-08-26T08:28:00Z',
    timeString: '14:28',
    title: 'Safety score changed: 89 → 72',
    description: 'Explainable safety engine adjusted score for separation (-15) and mist terrain (-15).',
    severity: 'info',
    touristId: 'T-003',
    touristName: 'Kabir Shah',
    groupId: 'NER-1024',
    iconType: 'score_change',
  },
  {
    id: 'INC-TL-004',
    timestamp: '2026-08-26T08:29:00Z',
    timeString: '14:29',
    title: 'Tourist entered high-risk zone (Remote Mountain Route)',
    description: 'Crossed geo-fence perimeter of steep ravine terrain. Critical hazard warning issued.',
    severity: 'danger',
    touristId: 'T-003',
    touristName: 'Kabir Shah',
    groupId: 'NER-1024',
    iconType: 'high_risk',
  },
  {
    id: 'INC-TL-005',
    timestamp: '2026-08-26T08:30:00Z',
    timeString: '14:30',
    title: 'Safety score dropped: 72 → 42 (🔴 HIGH RISK)',
    description: 'Compound risk factors: High-Risk Zone (-30), Separation >1000m (-25). Group status set to High Risk.',
    severity: 'danger',
    touristId: 'T-003',
    touristName: 'Kabir Shah',
    groupId: 'NER-1024',
    iconType: 'score_change',
  },
  {
    id: 'INC-TL-006',
    timestamp: '2026-08-26T08:31:00Z',
    timeString: '14:31',
    title: '🆘 PANIC ALERT CREATED',
    description: 'Tourist Kabir Shah pressed Emergency Panic Button. Exact fix broadcast to SEOC Command Grid.',
    severity: 'danger',
    touristId: 'T-003',
    touristName: 'Kabir Shah',
    groupId: 'NER-1024',
    iconType: 'panic',
  },
  {
    id: 'INC-TL-007',
    timestamp: '2026-08-26T08:32:00Z',
    timeString: '14:32',
    title: 'Authority acknowledged alert',
    description: 'Officer P. Barua (Badge #NER-POL-772) acknowledged incident. Preparing response dispatch.',
    severity: 'info',
    touristId: 'T-003',
    touristName: 'Kabir Shah',
    groupId: 'NER-1024',
    iconType: 'acknowledged',
  },
  {
    id: 'INC-TL-008',
    timestamp: '2026-08-26T08:35:00Z',
    timeString: '14:35',
    title: '🔄 Synced from offline device (3 Events Received)',
    description: 'Offline queue synchronized after tourist mobile client re-established 4G relay.',
    severity: 'success',
    touristId: 'T-003',
    touristName: 'Kabir Shah',
    groupId: 'NER-1024',
    iconType: 'synced',
  }
];

class AuthorityService {
  private static instance: AuthorityService;
  private groups: Group[] = [...INITIAL_AUTHORITY_GROUPS];
  private tourists: Tourist[] = [...INITIAL_AUTHORITY_TOURISTS];
  private alerts: Alert[] = [...INITIAL_AUTHORITY_ALERTS];
  private timeline: IncidentTimelineItem[] = [...INITIAL_INCIDENT_TIMELINE];

  private constructor() {}

  public static getInstance(): AuthorityService {
    if (!AuthorityService.instance) {
      AuthorityService.instance = new AuthorityService();
    }
    return AuthorityService.instance;
  }

  public getGroups(): Group[] {
    return [...this.groups];
  }

  public getGroupById(groupId: string): Group | undefined {
    return this.groups.find(g => g.id.toUpperCase() === groupId.toUpperCase());
  }

  public getTourists(): Tourist[] {
    return [...this.tourists];
  }

  public getTouristById(touristId: string): Tourist | undefined {
    return this.tourists.find(t => t.id.toUpperCase() === touristId.toUpperCase());
  }

  public getAlerts(): Alert[] {
    return [...this.alerts];
  }

  public getAlertById(alertId: string): Alert | undefined {
    return this.alerts.find(a => a.id === alertId);
  }

  public getTimeline(): IncidentTimelineItem[] {
    return [...this.timeline];
  }

  public getStats(): AuthorityDashboardStats {
    const activeAlerts = this.alerts.filter(a => a.authorityStatus !== 'resolved').length;
    const highRiskGroups = this.groups.filter(g => g.status === 'danger').length;
    return {
      activeGroups: this.groups.length,
      activeTourists: 48,
      activeAlerts,
      highRiskGroups,
      resolvedIncidentsToday: 5,
      offlineDevicesCount: 2,
    };
  }

  /**
   * Stage 2: Acknowledge Alert (NEW -> ACKNOWLEDGED)
   */
  public acknowledgeAlert(alertId: string): Alert | undefined {
    const alert = this.alerts.find(a => a.id === alertId);
    if (!alert) return undefined;

    alert.authorityStatus = 'acknowledged';
    alert.acknowledgedAt = new Date().toISOString();

    this.addTimelineEvent({
      id: `INC-TL-${Date.now().toString().slice(-4)}`,
      timestamp: new Date().toISOString(),
      timeString: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      title: `Authority acknowledged alert (${alert.id})`,
      description: `Incident acknowledged by Dispatcher on duty. Unit standing by.`,
      severity: 'info',
      touristId: alert.touristId,
      touristName: alert.touristName,
      groupId: alert.groupId,
      iconType: 'acknowledged',
    });

    return alert;
  }

  /**
   * Stage 3: Mark Responding (ACKNOWLEDGED -> RESPONDING)
   */
  public markResponding(alertId: string, unit = 'SDRF Mobile Response Unit #4'): Alert | undefined {
    const alert = this.alerts.find(a => a.id === alertId);
    if (!alert) return undefined;

    alert.authorityStatus = 'responding';
    alert.respondingAt = new Date().toISOString();
    alert.responderUnit = unit;

    this.addTimelineEvent({
      id: `INC-TL-${Date.now().toString().slice(-4)}`,
      timestamp: new Date().toISOString(),
      timeString: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      title: `Response unit dispatched: ${unit}`,
      description: `Field team en route to coordinates: ${alert.location.placeName || 'Shillong Ravine Corridor'}.`,
      severity: 'caution',
      touristId: alert.touristId,
      touristName: alert.touristName,
      groupId: alert.groupId,
      iconType: 'responding',
    });

    return alert;
  }

  /**
   * Stage 4: Resolve Alert (RESPONDING -> RESOLVED)
   */
  public resolveAlert(alertId: string, notes = 'Tourist located and verified safe by field unit.'): Alert | undefined {
    const alert = this.alerts.find(a => a.id === alertId);
    if (!alert) return undefined;

    alert.authorityStatus = 'resolved';
    alert.status = 'resolved';
    alert.resolvedAt = new Date().toISOString();
    alert.actionNotes = notes;

    this.addTimelineEvent({
      id: `INC-TL-${Date.now().toString().slice(-4)}`,
      timestamp: new Date().toISOString(),
      timeString: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      title: `Incident Resolved (${alert.id})`,
      description: notes,
      severity: 'success',
      touristId: alert.touristId,
      touristName: alert.touristName,
      groupId: alert.groupId,
      iconType: 'resolved',
    });

    return alert;
  }

  public addTimelineEvent(item: IncidentTimelineItem) {
    this.timeline.unshift(item);
  }
}

export const authorityService = AuthorityService.getInstance();
