import type { OfflineEvent, OfflineEventType, OfflineQueueStats, Location, Tourist, Group } from '../types';

const STORAGE_KEY = 'ASTRA_OFFLINE_QUEUE_V1';
const LAST_SYNC_KEY = 'ASTRA_LAST_SYNC_TIME_V1';

type QueueListener = (stats: OfflineQueueStats, events: OfflineEvent[]) => void;

class OfflineQueueService {
  private static instance: OfflineQueueService;
  private queue: OfflineEvent[] = [];
  private listeners: Set<QueueListener> = new Set();

  private constructor() {
    this.loadFromStorage();
  }

  public static getInstance(): OfflineQueueService {
    if (!OfflineQueueService.instance) {
      OfflineQueueService.instance = new OfflineQueueService();
    }
    return OfflineQueueService.instance;
  }

  private loadFromStorage() {
    if (typeof window === 'undefined') return;
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        this.queue = (JSON.parse(stored) as OfflineEvent[]).map(row => row.status === 'syncing' ? { ...row, status: 'pending' } : row);
      } else {
        this.queue = [];
      }
    } catch {
      this.queue = [];
    }
  }

  private saveToStorage() {
    if (typeof window === 'undefined') return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.queue));
      this.notify();
    } catch (e) {
      console.error('Failed to save offline queue to storage', e);
    }
  }

  /**
   * Enqueues an offline event with duplicate prevention.
   */
  public enqueue(
    type: OfflineEventType,
    touristId: string,
    groupId: string,
    location: Location,
    payload: Record<string, any>,
    touristName?: string
  ): OfflineEvent {
    const id = 'EVT-' + crypto.randomUUID();
    const event: OfflineEvent = {
      id,
      type,
      touristId,
      touristName: touristName || 'Tourist',
      groupId,
      timestamp: new Date().toISOString(),
      location,
      payload,
      status: 'pending',
      createdAt: new Date().toISOString(),
    };

    // Prevent duplicate entries
    const exists = this.queue.some((e) => e.id === event.id);
    if (!exists) {
      this.queue.unshift(event);
      this.saveToStorage();
    }

    return event;
  }

  public getPending(): OfflineEvent[] {
    return this.queue.filter((e) => e.status === 'pending' || e.status === 'failed');
  }

  public getAll(): OfflineEvent[] {
    return [...this.queue];
  }

  public markSyncing(ids: string[]) {
    this.queue = this.queue.map((e) =>
      ids.includes(e.id) ? { ...e, status: 'syncing' } : e
    );
    this.saveToStorage();
  }

  public markSynced(id: string) {
    this.queue = this.queue.map((e) =>
      e.id === id ? { ...e, status: 'synced', syncedAt: new Date().toISOString() } : e
    );
    localStorage.setItem(LAST_SYNC_KEY, new Date().toISOString());
    this.saveToStorage();
  }

  public markFailed(id: string, errorMessage?: string) {
    this.queue = this.queue.map((e) =>
      e.id === id ? { ...e, status: 'failed', errorMessage: errorMessage || 'Network transmission timeout' } : e
    );
    this.saveToStorage();
  }

  public clearQueue() {
    this.queue = [];
    this.saveToStorage();
  }

  public getStats(): OfflineQueueStats {
    const pendingCount = this.queue.filter((e) => e.status === 'pending').length;
    const syncedCount = this.queue.filter((e) => e.status === 'synced').length;
    const failedCount = this.queue.filter((e) => e.status === 'failed').length;
    const lastSyncedAt = localStorage.getItem(LAST_SYNC_KEY) || undefined;

    return {
      pendingCount,
      syncedCount,
      failedCount,
      totalCount: this.queue.length,
      lastSyncedAt,
    };
  }

  /**
   * Generates 5 synthetic offline events for the Phase 4 demo scenario.
   */
  public generateSyntheticOfflineEvents(tourist: Tourist, group: Group): OfflineEvent[] {
    const loc = tourist.lastKnownLocation;

    const eventsData: Array<{ type: OfflineEventType; payload: Record<string, any> }> = [
      {
        type: 'LOCATION_UPDATE',
        payload: {
          note: 'Waypoint fix cached via BLE beacon repeater',
          accuracyMeters: 4.2,
          speedKmh: 3.6,
        },
      },
      {
        type: 'STATUS_UPDATE',
        payload: {
          oldStatus: 'safe',
          newStatus: 'caution',
          reason: 'Tired / Moderate trail fatigue',
        },
      },
      {
        type: 'GROUP_SEPARATION',
        payload: {
          distanceMeters: 1250,
          thresholdMeters: 500,
          message: 'Separated from group center by 1.25 km',
        },
      },
      {
        type: 'GEOFENCE_ALERT',
        payload: {
          zoneId: 'ZONE-HIGH-RISK-03',
          zoneName: 'Remote Mountain Route (Steep Ravine)',
          riskLevel: 'HIGH',
        },
      },
      {
        type: 'SAFETY_SCORE_CHANGE',
        payload: {
          oldScore: 92,
          newScore: 61,
          deduction: -31,
          factors: ['Group Separation (-25)', 'Caution Zone (-15)'],
        },
      },
    ];

    const generated: OfflineEvent[] = [];
    eventsData.forEach((item, idx) => {
      const eventId = `EVT-DEMO-${Date.now().toString().slice(-4)}-0${idx + 1}`;
      const newEvt: OfflineEvent = {
        id: eventId,
        type: item.type,
        touristId: tourist.id,
        touristName: tourist.name,
        groupId: group.id,
        timestamp: new Date(Date.now() - (idx + 1) * 45000).toISOString(),
        location: {
          latitude: loc.latitude + (idx * 0.001),
          longitude: loc.longitude - (idx * 0.001),
          timestamp: new Date().toISOString(),
          placeName: `Trail Checkpoint #${idx + 1}, Meghalaya`,
        },
        payload: item.payload,
        status: 'pending',
        createdAt: new Date().toISOString(),
      };
      this.queue.unshift(newEvt);
      generated.push(newEvt);
    });

    this.saveToStorage();
    return generated;
  }

  public subscribe(listener: QueueListener): () => void {
    this.listeners.add(listener);
    listener(this.getStats(), this.getAll());
    return () => {
      this.listeners.delete(listener);
    };
  }

  private notify() {
    const stats = this.getStats();
    const all = this.getAll();
    this.listeners.forEach((listener) => listener(stats, all));
  }
}

export const offlineQueueService = OfflineQueueService.getInstance();
