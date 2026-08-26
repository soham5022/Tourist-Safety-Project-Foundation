import React, { createContext, useContext, useState, useEffect } from 'react';
import type { 
  Tourist, 
  Group, 
  Trip, 
  Alert, 
  GeoFence, 
  AuthorityDashboardStats, 
  UserRole,
  SafetyScoreDetails,
  SafetyStatus,
  DemoSimulationAction,
  NetworkStatus,
  OfflineEvent,
  OfflineQueueStats,
  SyncProgress,
  UserSession,
  AreaOfficer,
  SectorInfo
} from '../types';
import { 
  MOCK_TOURISTS, 
  MOCK_GROUPS, 
  MOCK_ALERTS, 
  MOCK_AUTHORITY_STATS, 
  MOCK_PRIMARY_TRIP,
  MOCK_CURRENT_TOURIST_ID,
  MOCK_CURRENT_GROUP_ID,
  MOCK_DEMO_USERS,
  MOCK_AREA_OFFICERS,
  MOCK_SECTORS
} from '../data/mockData';
import { 
  calculateDistanceMeters, 
  calculateGroupCenter, 
  SYNTHETIC_COORDINATES 
} from '../services/locationService';
import { 
  DEMO_RISK_ZONES 
} from '../services/geofenceService';
import { 
  calculateTouristSafetyScore 
} from '../services/safetyScoreService';
import { 
  evaluateGroupSafety, 
  type GroupSafetyEvaluation 
} from '../services/groupService';
import { 
  createGeofenceAlert, 
  createSeparationAlert 
} from '../services/alertService';
import { networkService } from '../services/networkService';
import { offlineQueueService } from '../services/offlineQueueService';
import { syncService } from '../services/syncService';
import { auditLogService } from '../services/auditLogService';

interface AppContextType {
  networkStatus: NetworkStatus;
  isOffline: boolean;
  isSyncing: boolean;
  isSynced: boolean;
  isOnline: boolean;
  toggleOfflineMode: () => void;
  userRole: UserRole;
  setUserRole: (role: UserRole) => void;
  currentUser: UserSession;
  switchRole: (role: UserRole) => void;
  isLoggedIn: boolean;
  setIsLoggedIn: (val: boolean) => void;
  loginDemoTourist: () => void;
  loginAsRole: (role: UserRole) => void;
  currentTourist: Tourist;
  setCurrentTourist: (t: Tourist) => void;
  currentGroup: Group;
  setCurrentGroup: (g: Group) => void;
  currentTrip: Trip;
  setCurrentTrip: (t: Trip) => void;
  groupMembers: Tourist[];
  tourists: Tourist[];
  groups: Group[];
  alerts: Alert[];
  geoFences: GeoFence[];
  stats: AuthorityDashboardStats;
  safetyScoreDetails: SafetyScoreDetails;
  groupSafetyEvaluation: GroupSafetyEvaluation;
  officers: AreaOfficer[];
  sectors: SectorInfo[];
  // SOS & Alerts
  triggerSOS: (customMessage?: string) => Alert;
  triggerGroupEmergency: (reason?: string) => Alert;
  resolveAlert: (alertId: string, notes?: string) => void;
  dismissSOS: () => void;
  isSosActive: boolean;
  updateMemberStatus: (touristId: string, newStatus: SafetyStatus, note?: string) => void;
  statusChangeNotification: string | null;
  clearStatusNotification: () => void;
  // Offline Queue & Sync
  offlineStats: OfflineQueueStats;
  offlineEvents: OfflineEvent[];
  syncProgress: SyncProgress | null;
  syncNow: () => Promise<{ success: boolean; syncedCount: number; failedCount: number }>;
  generateOfflineEvents: () => OfflineEvent[];
  clearOfflineQueue: () => void;
  // Simulation Controls
  currentSimulationAction: DemoSimulationAction;
  triggerSimulationAction: (action: DemoSimulationAction) => void;
  createGroupTrip: (data: {
    tripName: string;
    destination: string;
    startDate: string;
    endDate: string;
    maxMembers: number;
    emergencyContact: string;
  }) => { group: Group; trip: Trip };
  joinGroupTrip: (groupId: string) => { success: boolean; message: string };
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [networkStatus, setNetworkStatus] = useState<NetworkStatus>(networkService.getStatus());
  const [userRole, setUserRole] = useState<UserRole>('tourist');
  const [currentUser, setCurrentUser] = useState<UserSession>(MOCK_DEMO_USERS.tourist);
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(true);
  const [tourists, setTourists] = useState<Tourist[]>(MOCK_TOURISTS);
  const [groups, setGroups] = useState<Group[]>(MOCK_GROUPS);
  const [currentTrip, setCurrentTrip] = useState<Trip>(MOCK_PRIMARY_TRIP);
  const [alerts, setAlerts] = useState<Alert[]>(MOCK_ALERTS);
  const [geoFences] = useState<GeoFence[]>(DEMO_RISK_ZONES);
  const [stats, setStats] = useState<AuthorityDashboardStats>(MOCK_AUTHORITY_STATS);
  const [officers] = useState<AreaOfficer[]>(MOCK_AREA_OFFICERS);
  const [sectors] = useState<SectorInfo[]>(MOCK_SECTORS);
  const [isSosActive, setIsSosActive] = useState<boolean>(false);
  const [statusChangeNotification, setStatusChangeNotification] = useState<string | null>(null);
  const [currentSimulationAction, setCurrentSimulationAction] = useState<DemoSimulationAction>('normal');

  // Offline queue state
  const [offlineStats, setOfflineStats] = useState<OfflineQueueStats>(offlineQueueService.getStats());
  const [offlineEvents, setOfflineEvents] = useState<OfflineEvent[]>(offlineQueueService.getAll());
  const [syncProgress, setSyncProgress] = useState<SyncProgress | null>(null);

  const currentTourist = tourists.find(t => t.id === MOCK_CURRENT_TOURIST_ID) || tourists[0];
  const currentGroup = groups.find(g => g.id === MOCK_CURRENT_GROUP_ID) || groups[0];
  const groupMembers = tourists.filter(t => currentGroup.memberIds.includes(t.id));

  const isOffline = networkStatus === 'offline';
  const isSyncing = networkStatus === 'syncing';
  const isSynced = networkStatus === 'synced';
  const isOnline = networkStatus === 'online';

  // Subscriptions to network and queue services
  useEffect(() => {
    const unsubNet = networkService.subscribe((status) => {
      setNetworkStatus(status);
    });

    const unsubQueue = offlineQueueService.subscribe((qStats, allEvents) => {
      setOfflineStats(qStats);
      setOfflineEvents(allEvents);
    });

    const unsubSync = syncService.subscribeProgress((progress) => {
      setSyncProgress(progress);
    });

    return () => {
      unsubNet();
      unsubQueue();
      unsubSync();
    };
  }, []);

  // Dynamic Group Center and Group Safety evaluation
  const groupCenter = calculateGroupCenter(groupMembers, 500);
  const groupSafetyEvaluation = evaluateGroupSafety(groupMembers);

  // Dynamic Safety Score for current tourist
  const currentDistanceToCenter = calculateDistanceMeters(
    currentTourist.lastKnownLocation.latitude,
    currentTourist.lastKnownLocation.longitude,
    groupCenter.latitude,
    groupCenter.longitude
  );

  const safetyScoreDetails = calculateTouristSafetyScore(
    currentTourist,
    currentTourist.distanceFromCenterMeters || currentDistanceToCenter
  );

  const switchRole = (role: UserRole) => {
    setUserRole(role);
    setCurrentUser(MOCK_DEMO_USERS[role] || MOCK_DEMO_USERS.tourist);
    setIsLoggedIn(true);
  };

  const loginAsRole = (role: UserRole) => {
    switchRole(role);
  };

  const loginDemoTourist = () => {
    switchRole('tourist');
  };

  const toggleOfflineMode = () => {
    networkService.toggleSimulation();
  };

  // Group Lead: Trigger Group Emergency
  const triggerGroupEmergency = (reason?: string): Alert => {
    const now = new Date();
    const loc = currentGroup.groupCenter || { latitude: 25.5788, longitude: 91.8933, timestamp: now.toISOString(), placeName: 'Shillong Sector' };

    const alertMessage = reason || `🚨 GROUP EMERGENCY: Group Leader ${currentGroup.leaderName} broadcast emergency for all ${groupMembers.length} members of Group ${currentGroup.id}!`;

    const newAlert: Alert = {
      id: `ALT-GRP-EMG-${Date.now().toString().slice(-4)}`,
      type: 'group_emergency',
      severity: 'danger',
      groupId: currentGroup.id,
      groupName: currentGroup.name,
      message: alertMessage,
      timestamp: now.toISOString(),
      location: { ...loc, timestamp: now.toISOString() },
      status: 'active',
      authorityStatus: 'new',
      assignedArea: 'Shillong Sector',
      assignedOfficerName: 'Inspector Ananya Singh',
      recommendedAction: 'Dispatch Shillong Area Patrol Unit #1 & notify SDRF search line.',
    };

    setAlerts(prev => [newAlert, ...prev]);
    setIsSosActive(true);
    setStatusChangeNotification(`🚨 GROUP EMERGENCY DECLARED by ${currentGroup.leaderName}! Dispatched to Shillong Area Police.`);

    setGroups(prev => prev.map(g => g.id === currentGroup.id ? { ...g, status: 'danger', safetyScore: 45 } : g));
    setTourists(prev => prev.map(t => currentGroup.memberIds.includes(t.id) ? { ...t, status: 'danger' } : t));

    return newAlert;
  };

  // Trigger individual SOS alert
  const triggerSOS = (customMessage?: string): Alert => {
    const now = new Date();
    const loc = currentTourist.lastKnownLocation;

    if (isOffline) {
      const offlineMsg = customMessage || `🔴 PANIC ALERT CREATED: Emergency registered offline on device by ${currentTourist.name}. Stored in local sync queue. Last Known Location: ${loc.placeName || 'Shillong Trail'}. Time Created: ${now.toLocaleTimeString()}`;

      offlineQueueService.enqueue(
        'PANIC_ALERT',
        currentTourist.id,
        currentGroup.id,
        loc,
        {
          priority: 'CRITICAL_EMERGENCY',
          timeCreated: now.toLocaleTimeString(),
          locationNote: loc.placeName,
          assignedArea: 'Shillong Sector',
        },
        currentTourist.name
      );

      const localAlert: Alert = {
        id: `ALT-SOS-OFF-${Date.now().toString().slice(-4)}`,
        type: 'panic_offline',
        severity: 'danger',
        touristId: currentTourist.id,
        touristName: currentTourist.name,
        groupId: currentGroup.id,
        groupName: currentGroup.name,
        message: offlineMsg,
        timestamp: now.toISOString(),
        location: { ...loc, timestamp: now.toISOString() },
        status: 'active',
        authorityStatus: 'new',
        isOfflineQueued: true,
        assignedArea: 'Shillong Sector',
        assignedOfficerName: 'Inspector Ananya Singh',
        actionNotes: 'Saved on device. Will synchronize when network connectivity returns.',
      };

      setAlerts(prev => [localAlert, ...prev]);
      setIsSosActive(true);
      setStatusChangeNotification(`🔴 PANIC ALERT CREATED: Saved locally on device (${now.toLocaleTimeString()}). Waiting for network sync.`);
      setTourists(prev => prev.map(t => t.id === currentTourist.id ? { ...t, status: 'danger', safetyScore: 28 } : t));
      return localAlert;
    }

    const newAlert: Alert = {
      id: `ALT-SOS-${Date.now().toString().slice(-4)}`,
      type: 'sos',
      severity: 'danger',
      touristId: currentTourist.id,
      touristName: currentTourist.name,
      groupId: currentGroup.id,
      groupName: currentGroup.name,
      message: customMessage || `EMERGENCY SOS TRIGGERED by ${currentTourist.name} at ${loc.placeName || 'Current Location'}. Dispatched to Area Police & SEOC.`,
      timestamp: now.toISOString(),
      location: { ...loc, timestamp: now.toISOString() },
      status: 'active',
      authorityStatus: 'new',
      assignedArea: 'Shillong Sector',
      assignedOfficerName: 'Inspector Ananya Singh',
      recommendedAction: 'Dispatch SDRF Mobile Response Unit from Shillong Central Post.',
    };

    setAlerts(prev => [newAlert, ...prev]);
    setIsSosActive(true);
    setStatusChangeNotification(`🚨 EMERGENCY SOS TRIGGERED for ${currentTourist.name}!`);
    setStats(prev => ({
      ...prev,
      activeAlerts: prev.activeAlerts + 1,
      highRiskGroups: prev.highRiskGroups + 1,
    }));

    setTourists(prev => prev.map(t => t.id === currentTourist.id ? { ...t, status: 'danger', safetyScore: 28 } : t));
    return newAlert;
  };

  const dismissSOS = () => {
    setIsSosActive(false);
    setTourists(prev => prev.map(t => t.id === currentTourist.id ? { ...t, status: 'safe', safetyScore: 92 } : t));
    setStatusChangeNotification(null);
  };

  const resolveAlert = (alertId: string, notes?: string) => {
    setAlerts(prev => prev.map(a => {
      if (a.id === alertId) {
        return {
          ...a,
          status: 'resolved',
          authorityStatus: 'resolved',
          resolvedAt: new Date().toISOString(),
          actionNotes: notes || 'Resolved and verified safe by Area Police Unit.',
        };
      }
      return a;
    }));

    setStats(prev => ({
      ...prev,
      activeAlerts: Math.max(0, prev.activeAlerts - 1),
      resolvedIncidentsToday: prev.resolvedIncidentsToday + 1,
    }));
  };

  const updateMemberStatus = (touristId: string, newStatus: SafetyStatus, note?: string) => {
    const targetTourist = tourists.find(t => t.id === touristId);
    const touristName = targetTourist ? targetTourist.name : 'Tourist';

    if (isOffline) {
      offlineQueueService.enqueue(
        'STATUS_UPDATE',
        touristId,
        currentGroup.id,
        targetTourist ? targetTourist.lastKnownLocation : { latitude: 25.5788, longitude: 91.8933, timestamp: new Date().toISOString() },
        { oldStatus: targetTourist?.status, newStatus, note },
        touristName
      );
    }

    setTourists(prev => prev.map(t => {
      if (t.id === touristId) {
        const scoreCalc = calculateTouristSafetyScore(t, t.distanceFromCenterMeters || 120, newStatus);
        return {
          ...t,
          status: newStatus,
          safetyScore: scoreCalc.overallScore,
          statusNotes: note || (newStatus === 'caution' ? 'Need assistance' : newStatus === 'danger' ? 'Emergency' : 'Normal'),
          lastUpdateText: 'Just now',
        };
      }
      return t;
    }));

    if (newStatus === 'caution') {
      const msg = isOffline 
        ? `⚠️ Status saved locally: ${touristName} marked "Need Assistance". Waiting for sync.`
        : `⚠️ Tourist status changed: ${touristName} needs assistance.`;
      setStatusChangeNotification(msg);
      
      const cautionAlert: Alert = {
        id: `ALT-AST-${Date.now().toString().slice(-4)}`,
        type: 'assistance_requested',
        severity: 'caution',
        touristId: touristId,
        touristName: touristName,
        groupId: currentGroup.id,
        groupName: currentGroup.name,
        message: `${touristName} marked status as "Need Assistance" in ${currentGroup.name}.`,
        timestamp: new Date().toISOString(),
        location: targetTourist ? targetTourist.lastKnownLocation : { latitude: 25.5788, longitude: 91.8933, timestamp: new Date().toISOString() },
        status: 'active',
        authorityStatus: 'new',
        isOfflineQueued: isOffline,
        assignedArea: 'Shillong Sector',
        assignedOfficerName: 'Inspector Ananya Singh',
      };
      setAlerts(prev => [cautionAlert, ...prev]);
    } else if (newStatus === 'danger') {
      triggerSOS(`Emergency status reported by ${touristName}`);
    } else {
      setStatusChangeNotification(`✅ ${touristName} status marked as Safe.`);
      setTimeout(() => setStatusChangeNotification(null), 4000);
    }
  };

  const clearStatusNotification = () => {
    setStatusChangeNotification(null);
  };

  const syncNow = async () => {
    return syncService.syncPendingEvents();
  };

  const generateOfflineEvents = () => {
    return offlineQueueService.generateSyntheticOfflineEvents(currentTourist, currentGroup);
  };

  const clearOfflineQueue = () => {
    offlineQueueService.clearQueue();
  };

  // Master Simulation Engine
  const triggerSimulationAction = (action: DemoSimulationAction) => {
    setCurrentSimulationAction(action);

    if (action === 'simulate_offline') {
      networkService.simulateOffline();
      setStatusChangeNotification('🔴 OFFLINE MODE: Network signal lost. Local safety engine active on device.');
    } else if (action === 'restore_network') {
      networkService.restoreOnline();
      setStatusChangeNotification('🔄 NETWORK RESTORED: Auto-syncing pending offline queue...');
      syncService.syncPendingEvents();
    } else if (action === 'generate_offline_events') {
      const generated = offlineQueueService.generateSyntheticOfflineEvents(currentTourist, currentGroup);
      setStatusChangeNotification(`📦 5 Offline events generated (${generated.length} total added to queue).`);
    } else if (action === 'reset_offline_demo' || action === 'reset') {
      offlineQueueService.clearQueue();
      networkService.restoreOnline();
      auditLogService.restoreChain();
      setIsSosActive(false);

      setTourists(prev => prev.map(t => {
        if (t.id === 'T-001') {
          return {
            ...t,
            lastKnownLocation: { ...t.lastKnownLocation, latitude: SYNTHETIC_COORDINATES.AARAV_SHARMA_DEFAULT.latitude, longitude: SYNTHETIC_COORDINATES.AARAV_SHARMA_DEFAULT.longitude, placeName: SYNTHETIC_COORDINATES.AARAV_SHARMA_DEFAULT.placeName },
            distanceFromCenterMeters: 120,
            isSeparated: false,
            status: 'safe',
            safetyScore: 92,
            lastUpdateText: 'Just now',
          };
        }
        if (t.id === 'T-002') {
          return {
            ...t,
            lastKnownLocation: { ...t.lastKnownLocation, latitude: SYNTHETIC_COORDINATES.RIYA_PATIL_DEFAULT.latitude, longitude: SYNTHETIC_COORDINATES.RIYA_PATIL_DEFAULT.longitude, placeName: SYNTHETIC_COORDINATES.RIYA_PATIL_DEFAULT.placeName },
            distanceFromCenterMeters: 180,
            isSeparated: false,
            status: 'safe',
            safetyScore: 89,
            lastUpdateText: '1 min ago',
          };
        }
        if (t.id === 'T-003') {
          return {
            ...t,
            lastKnownLocation: { ...t.lastKnownLocation, latitude: SYNTHETIC_COORDINATES.KABIR_SHAH_DEFAULT.latitude, longitude: SYNTHETIC_COORDINATES.KABIR_SHAH_DEFAULT.longitude, placeName: SYNTHETIC_COORDINATES.KABIR_SHAH_DEFAULT.placeName },
            distanceFromCenterMeters: 210,
            isSeparated: false,
            status: 'safe',
            safetyScore: 94,
            lastUpdateText: '2 min ago',
          };
        }
        return t;
      }));

      setGroups(prev => prev.map(g => g.id === MOCK_CURRENT_GROUP_ID ? { ...g, status: 'safe', safetyScore: 92 } : g));
      setAlerts(MOCK_ALERTS);
      setStatusChangeNotification('🟢 PROTOTYPE DEMO RESET: All tourists safe (92/100), offline queue cleared, network online.');
    } else if (action === 'normal') {
      setTourists(prev => prev.map(t => {
        if (t.id === 'T-001') {
          return {
            ...t,
            lastKnownLocation: { ...t.lastKnownLocation, latitude: SYNTHETIC_COORDINATES.AARAV_SHARMA_DEFAULT.latitude, longitude: SYNTHETIC_COORDINATES.AARAV_SHARMA_DEFAULT.longitude, placeName: SYNTHETIC_COORDINATES.AARAV_SHARMA_DEFAULT.placeName },
            distanceFromCenterMeters: 120,
            isSeparated: false,
            status: 'safe',
            safetyScore: 92,
            lastUpdateText: 'Just now',
          };
        }
        if (t.id === 'T-002') {
          return {
            ...t,
            lastKnownLocation: { ...t.lastKnownLocation, latitude: SYNTHETIC_COORDINATES.RIYA_PATIL_DEFAULT.latitude, longitude: SYNTHETIC_COORDINATES.RIYA_PATIL_DEFAULT.longitude, placeName: SYNTHETIC_COORDINATES.RIYA_PATIL_DEFAULT.placeName },
            distanceFromCenterMeters: 180,
            isSeparated: false,
            status: 'safe',
            safetyScore: 89,
            lastUpdateText: '1 min ago',
          };
        }
        if (t.id === 'T-003') {
          return {
            ...t,
            lastKnownLocation: { ...t.lastKnownLocation, latitude: SYNTHETIC_COORDINATES.KABIR_SHAH_DEFAULT.latitude, longitude: SYNTHETIC_COORDINATES.KABIR_SHAH_DEFAULT.longitude, placeName: SYNTHETIC_COORDINATES.KABIR_SHAH_DEFAULT.placeName },
            distanceFromCenterMeters: 210,
            isSeparated: false,
            status: 'safe',
            safetyScore: 94,
            lastUpdateText: '2 min ago',
          };
        }
        return t;
      }));

      setGroups(prev => prev.map(g => g.id === MOCK_CURRENT_GROUP_ID ? { ...g, status: 'safe', safetyScore: 92 } : g));
      setStatusChangeNotification('🟢 All tourists returned to Safe Corridor (Group Score: 92/100).');
    } else if (action === 'separated') {
      const newLocation = {
        latitude: SYNTHETIC_COORDINATES.KABIR_SHAH_SEPARATED.latitude,
        longitude: SYNTHETIC_COORDINATES.KABIR_SHAH_SEPARATED.longitude,
        placeName: SYNTHETIC_COORDINATES.KABIR_SHAH_SEPARATED.placeName,
        altitude: SYNTHETIC_COORDINATES.KABIR_SHAH_SEPARATED.altitude,
        timestamp: new Date().toISOString(),
      };

      const kabirTourist = tourists.find(t => t.id === 'T-003') || tourists[0];
      const sepAlert = createSeparationAlert(kabirTourist, 1250, newLocation);
      sepAlert.isOfflineQueued = isOffline;
      sepAlert.assignedArea = 'Shillong Sector';
      sepAlert.assignedOfficerName = 'Inspector Ananya Singh';
      setAlerts(prev => [sepAlert, ...prev]);

      if (isOffline) {
        offlineQueueService.enqueue('GROUP_SEPARATION', 'T-003', currentGroup.id, newLocation, { distanceMeters: 1250, assignedArea: 'Shillong Sector' }, 'Kabir Shah');
        offlineQueueService.enqueue('SAFETY_SCORE_CHANGE', 'T-003', currentGroup.id, newLocation, { newScore: 61 }, 'Kabir Shah');
      }

      setTourists(prev => prev.map(t => {
        if (t.id === 'T-003') {
          return {
            ...t,
            lastKnownLocation: newLocation,
            distanceFromCenterMeters: 1250,
            isSeparated: true,
            status: 'caution',
            safetyScore: 61,
            lastUpdateText: '3 min ago (Lagging)',
          };
        }
        return t;
      }));

      setGroups(prev => prev.map(g => g.id === MOCK_CURRENT_GROUP_ID ? { ...g, status: 'caution', safetyScore: 81 } : g));
      setStatusChangeNotification(isOffline 
        ? '⚠️ MEMBER SEPARATION: Kabir Shah is 1.25 km away (Saved locally on device).'
        : '⚠️ MEMBER SEPARATION: Kabir Shah is 1.25 km away from the group.');
    } else if (action === 'high_risk_zone') {
      const newLocation = {
        latitude: SYNTHETIC_COORDINATES.KABIR_SHAH_HIGH_RISK_ZONE.latitude,
        longitude: SYNTHETIC_COORDINATES.KABIR_SHAH_HIGH_RISK_ZONE.longitude,
        placeName: SYNTHETIC_COORDINATES.KABIR_SHAH_HIGH_RISK_ZONE.placeName,
        altitude: SYNTHETIC_COORDINATES.KABIR_SHAH_HIGH_RISK_ZONE.altitude,
        timestamp: new Date().toISOString(),
      };

      const highRiskZone = DEMO_RISK_ZONES.find(z => z.id === 'ZONE-HIGH-RISK-03') || DEMO_RISK_ZONES[2];
      const kabirTourist = tourists.find(t => t.id === 'T-003') || tourists[0];
      const geoAlert = createGeofenceAlert(kabirTourist, highRiskZone, 'HIGH_RISK_ZONE_ENTERED');
      geoAlert.isOfflineQueued = isOffline;
      geoAlert.assignedArea = 'Shillong Sector';
      geoAlert.assignedOfficerName = 'Inspector Ananya Singh';
      setAlerts(prev => [geoAlert, ...prev]);

      if (isOffline) {
        offlineQueueService.enqueue('GEOFENCE_ALERT', 'T-003', currentGroup.id, newLocation, { zoneId: highRiskZone.id, zoneName: highRiskZone.name, riskLevel: 'HIGH', assignedArea: 'Shillong Sector' }, 'Kabir Shah');
        offlineQueueService.enqueue('SAFETY_SCORE_CHANGE', 'T-003', currentGroup.id, newLocation, { newScore: 50 }, 'Kabir Shah');
      }

      setTourists(prev => prev.map(t => {
        if (t.id === 'T-003') {
          return {
            ...t,
            lastKnownLocation: newLocation,
            distanceFromCenterMeters: 1450,
            isSeparated: true,
            status: 'danger',
            safetyScore: 50,
            lastUpdateText: 'Just now',
          };
        }
        return t;
      }));

      setGroups(prev => prev.map(g => g.id === MOCK_CURRENT_GROUP_ID ? { ...g, status: 'danger', safetyScore: 77 } : g));
      setStatusChangeNotification(isOffline
        ? `🔴 HIGH-RISK ZONE DETECTED: Kabir Shah entered ${highRiskZone.name} (Alert saved locally in offline queue).`
        : `🔴 HIGH-RISK ZONE DETECTED: Kabir Shah entered ${highRiskZone.name}!`);
    } else if (action === 'caution_zone') {
      const newLocation = {
        latitude: SYNTHETIC_COORDINATES.KABIR_SHAH_CAUTION_ZONE.latitude,
        longitude: SYNTHETIC_COORDINATES.KABIR_SHAH_CAUTION_ZONE.longitude,
        placeName: SYNTHETIC_COORDINATES.KABIR_SHAH_CAUTION_ZONE.placeName,
        altitude: SYNTHETIC_COORDINATES.KABIR_SHAH_CAUTION_ZONE.altitude,
        timestamp: new Date().toISOString(),
      };

      const cautionZone = DEMO_RISK_ZONES.find(z => z.id === 'ZONE-CAUTION-02') || DEMO_RISK_ZONES[1];
      const kabirTourist = tourists.find(t => t.id === 'T-003') || tourists[0];
      const geoAlert = createGeofenceAlert(kabirTourist, cautionZone, 'CAUTION_ZONE_ENTERED');
      geoAlert.isOfflineQueued = isOffline;
      geoAlert.assignedArea = 'Shillong Sector';
      geoAlert.assignedOfficerName = 'Inspector Ananya Singh';
      setAlerts(prev => [geoAlert, ...prev]);

      if (isOffline) {
        offlineQueueService.enqueue('GEOFENCE_ALERT', 'T-003', currentGroup.id, newLocation, { zoneId: cautionZone.id, zoneName: cautionZone.name, assignedArea: 'Shillong Sector' }, 'Kabir Shah');
      }

      setTourists(prev => prev.map(t => {
        if (t.id === 'T-003') {
          return {
            ...t,
            lastKnownLocation: newLocation,
            distanceFromCenterMeters: 780,
            isSeparated: true,
            status: 'caution',
            safetyScore: 65,
            lastUpdateText: 'Just now',
          };
        }
        return t;
      }));

      setGroups(prev => prev.map(g => g.id === MOCK_CURRENT_GROUP_ID ? { ...g, status: 'caution', safetyScore: 82 } : g));
      setStatusChangeNotification(`🟡 CAUTION ZONE: Kabir Shah entered ${cautionZone.name}.`);
    } else if (action === 'restricted_zone') {
      const newLocation = {
        latitude: SYNTHETIC_COORDINATES.KABIR_SHAH_RESTRICTED_ZONE.latitude,
        longitude: SYNTHETIC_COORDINATES.KABIR_SHAH_RESTRICTED_ZONE.longitude,
        placeName: SYNTHETIC_COORDINATES.KABIR_SHAH_RESTRICTED_ZONE.placeName,
        altitude: SYNTHETIC_COORDINATES.KABIR_SHAH_RESTRICTED_ZONE.altitude,
        timestamp: new Date().toISOString(),
      };

      const restrictedZone = DEMO_RISK_ZONES.find(z => z.id === 'ZONE-RESTRICTED-04') || DEMO_RISK_ZONES[3];
      const kabirTourist = tourists.find(t => t.id === 'T-003') || tourists[0];
      const geoAlert = createGeofenceAlert(kabirTourist, restrictedZone, 'RESTRICTED_ZONE_ENTERED');
      geoAlert.isOfflineQueued = isOffline;
      geoAlert.assignedArea = 'Shillong Sector';
      geoAlert.assignedOfficerName = 'Inspector Ananya Singh';
      setAlerts(prev => [geoAlert, ...prev]);

      if (isOffline) {
        offlineQueueService.enqueue('GEOFENCE_ALERT', 'T-003', currentGroup.id, newLocation, { zoneId: restrictedZone.id, riskLevel: 'CRITICAL', assignedArea: 'Shillong Sector' }, 'Kabir Shah');
      }

      setTourists(prev => prev.map(t => {
        if (t.id === 'T-003') {
          return {
            ...t,
            lastKnownLocation: newLocation,
            distanceFromCenterMeters: 2100,
            isSeparated: true,
            status: 'danger',
            safetyScore: 35,
            lastUpdateText: 'Just now',
          };
        }
        return t;
      }));

      setGroups(prev => prev.map(g => g.id === MOCK_CURRENT_GROUP_ID ? { ...g, status: 'danger', safetyScore: 72 } : g));
      setStatusChangeNotification(`🔴 RESTRICTED ZONE BREACH: Kabir Shah entered ${restrictedZone.name}!`);
    } else if (action === 'assistance') {
      updateMemberStatus('T-003', 'caution', 'Tired / Lagging behind group');
    }
  };

  const createGroupTrip = (data: {
    tripName: string;
    destination: string;
    startDate: string;
    endDate: string;
    maxMembers: number;
    emergencyContact: string;
  }) => {
    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    const newGroupId = `NER-${randomSuffix}`;
    const newTripId = `TRIP-${Date.now().toString().slice(-6)}`;

    const newGroup: Group = {
      id: newGroupId,
      name: `${data.tripName} Group`,
      tripName: data.tripName,
      destination: data.destination,
      region: 'Meghalaya',
      memberIds: [currentTourist.id],
      safetyScore: 95,
      status: 'safe',
      leaderId: currentTourist.id,
      leaderName: currentTourist.name,
      createdAt: new Date().toISOString(),
      lastSyncTimestamp: new Date().toISOString(),
      beaconStatus: 'active',
      groupCenter: {
        latitude: 25.5788,
        longitude: 91.8933,
        placeName: `${data.destination} Base Camp`,
        radiusMeters: 500,
      },
    };

    const newTrip: Trip = {
      id: newTripId,
      name: data.tripName,
      destination: data.destination,
      region: 'North-East India',
      startDate: data.startDate,
      endDate: data.endDate,
      groupId: newGroupId,
      maxMembers: data.maxMembers,
      emergencyContact: data.emergencyContact,
      status: 'active',
      itinerary: [
        {
          day: 1,
          title: `Arrival at ${data.destination}`,
          location: data.destination,
          description: `Group assembly, briefing, and safety check at ${data.destination} arrival center.`,
          status: 'in_progress',
        },
        {
          day: 2,
          title: 'Exploration & Trail Trek',
          location: `${data.destination} Safe Corridor`,
          description: 'Guided nature trek along designated safe-zone coordinates.',
          status: 'upcoming',
        },
        {
          day: 3,
          title: 'Return & Transit',
          location: `${data.destination} Base`,
          description: 'Group debrief, badge sync, and homeward transit.',
          status: 'upcoming',
        },
      ],
    };

    setGroups(prev => [newGroup, ...prev]);
    setCurrentTrip(newTrip);
    setTourists(prev => prev.map(t => t.id === currentTourist.id ? { ...t, tripId: newGroupId, tripName: data.tripName, isLeader: true } : t));
    
    return { group: newGroup, trip: newTrip };
  };

  const joinGroupTrip = (groupId: string) => {
    const targetGroup = groups.find(g => g.id.toUpperCase() === groupId.trim().toUpperCase());
    if (targetGroup) {
      if (!targetGroup.memberIds.includes(currentTourist.id)) {
        setGroups(prev => prev.map(g => {
          if (g.id === targetGroup.id) {
            return {
              ...g,
              memberIds: [...g.memberIds, currentTourist.id],
            };
          }
          return g;
        }));
      }
      setTourists(prev => prev.map(t => t.id === currentTourist.id ? { ...t, tripId: targetGroup.id, tripName: targetGroup.tripName } : t));
      return { success: true, message: `Successfully joined ${targetGroup.name} (${targetGroup.id})!` };
    }
    return { success: false, message: `Group ID "${groupId}" not found in North-East Region registry.` };
  };

  return (
    <AppContext.Provider
      value={{
        networkStatus,
        isOffline,
        isSyncing,
        isSynced,
        isOnline,
        toggleOfflineMode,
        userRole,
        setUserRole,
        currentUser,
        switchRole,
        isLoggedIn,
        setIsLoggedIn,
        loginDemoTourist,
        loginAsRole,
        currentTourist,
        setCurrentTourist: (t) => setTourists(prev => prev.map(x => x.id === t.id ? t : x)),
        currentGroup,
        setCurrentGroup: (g) => setGroups(prev => prev.map(x => x.id === g.id ? g : x)),
        currentTrip,
        setCurrentTrip,
        groupMembers,
        tourists,
        groups,
        alerts,
        geoFences,
        stats,
        safetyScoreDetails,
        groupSafetyEvaluation,
        officers,
        sectors,
        triggerSOS,
        triggerGroupEmergency,
        resolveAlert,
        dismissSOS,
        isSosActive,
        updateMemberStatus,
        statusChangeNotification,
        clearStatusNotification,
        offlineStats,
        offlineEvents,
        syncProgress,
        syncNow,
        generateOfflineEvents,
        clearOfflineQueue,
        currentSimulationAction,
        triggerSimulationAction,
        createGroupTrip,
        joinGroupTrip,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = (): AppContextType => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
