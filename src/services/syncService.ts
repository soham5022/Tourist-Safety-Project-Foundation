import type { SyncProgress } from '../types';
import { offlineQueueService } from './offlineQueueService';
import { networkService } from './networkService';

type SyncProgressListener = (progress: SyncProgress | null) => void;

class SyncService {
  private static instance: SyncService;
  private isSyncing = false;
  private listeners: Set<SyncProgressListener> = new Set();

  private constructor() {}

  public static getInstance(): SyncService {
    if (!SyncService.instance) {
      SyncService.instance = new SyncService();
    }
    return SyncService.instance;
  }

  public subscribeProgress(listener: SyncProgressListener): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  private notifyProgress(progress: SyncProgress | null) {
    this.listeners.forEach((listener) => listener(progress));
  }

  /**
   * Performs progressive batch synchronization of all pending offline events.
   */
  public async syncPendingEvents(): Promise<{ success: boolean; syncedCount: number; failedCount: number }> {
    if (this.isSyncing) {
      return { success: false, syncedCount: 0, failedCount: 0 };
    }

    const pending = offlineQueueService.getPending();
    if (pending.length === 0) {
      networkService.setStatus('synced');
      setTimeout(() => networkService.setStatus('online'), 2500);
      return { success: true, syncedCount: 0, failedCount: 0 };
    }

    this.isSyncing = true;
    networkService.setStatus('syncing');
    const total = pending.length;
    let syncedCount = 0;
    let failedCount = 0;

    offlineQueueService.markSyncing(pending.map((e) => e.id));

    // Progressively sync each item with visual delay for realistic demonstration
    for (let i = 0; i < total; i++) {
      const event = pending[i];

      const current = i + 1;
      const percentage = Math.round((current / total) * 100);
      this.notifyProgress({
        total,
        current,
        percentage,
        statusText: `Synchronizing event ${current} of ${total}: ${event.type.replace(/_/g, ' ')}...`,
      });

      // Simulate network hop latency (200ms per event)
      await new Promise((resolve) => setTimeout(resolve, 220));

      try {
        // Attempt simulated transmission to Central Event Store
        offlineQueueService.markSynced(event.id);
        syncedCount++;
      } catch (err) {
        offlineQueueService.markFailed(event.id, String(err));
        failedCount++;
      }
    }

    this.notifyProgress({
      total,
      current: total,
      percentage: 100,
      statusText: `✅ ${syncedCount} of ${total} events successfully synchronized!`,
    });

    this.isSyncing = false;
    networkService.setStatus('synced');

    setTimeout(() => {
      this.notifyProgress(null);
      networkService.setStatus('online');
    }, 3000);

    return {
      success: failedCount === 0,
      syncedCount,
      failedCount,
    };
  }
}

export const syncService = SyncService.getInstance();
