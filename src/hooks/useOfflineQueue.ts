import { useState, useEffect, useCallback } from 'react';
import type { OfflineEvent, OfflineQueueStats, SyncProgress, Tourist, Group } from '../types';
import { offlineQueueService } from '../services/offlineQueueService';
import { syncService } from '../services/syncService';

export function useOfflineQueue() {
  const [stats, setStats] = useState<OfflineQueueStats>(offlineQueueService.getStats());
  const [events, setEvents] = useState<OfflineEvent[]>(offlineQueueService.getAll());
  const [syncProgress, setSyncProgress] = useState<SyncProgress | null>(null);

  useEffect(() => {
    const unsubQueue = offlineQueueService.subscribe((newStats, allEvents) => {
      setStats(newStats);
      setEvents(allEvents);
    });

    const unsubSync = syncService.subscribeProgress((progress) => {
      setSyncProgress(progress);
    });

    return () => {
      unsubQueue();
      unsubSync();
    };
  }, []);

  const syncNow = useCallback(() => {
    return syncService.syncPendingEvents();
  }, []);

  const generateEvents = useCallback((tourist: Tourist, group: Group) => {
    return offlineQueueService.generateSyntheticOfflineEvents(tourist, group);
  }, []);

  const clearQueue = useCallback(() => {
    offlineQueueService.clearQueue();
  }, []);

  return {
    stats,
    events,
    pendingEvents: events.filter((e) => e.status === 'pending' || e.status === 'failed'),
    syncedEvents: events.filter((e) => e.status === 'synced'),
    pendingCount: stats.pendingCount,
    syncedCount: stats.syncedCount,
    failedCount: stats.failedCount,
    totalCount: stats.totalCount,
    lastSyncedAt: stats.lastSyncedAt,
    syncProgress,
    syncNow,
    generateEvents,
    clearQueue,
  };
}
