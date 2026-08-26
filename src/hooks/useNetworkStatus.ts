import { useState, useEffect } from 'react';
import type { NetworkStatus } from '../types';
import { networkService } from '../services/networkService';

export function useNetworkStatus() {
  const [status, setStatus] = useState<NetworkStatus>(networkService.getStatus());
  const [isSimulatedOffline, setIsSimulatedOffline] = useState<boolean>(networkService.getIsSimulatedOffline());

  useEffect(() => {
    const unsubscribe = networkService.subscribe((newStatus, simulated) => {
      setStatus(newStatus);
      setIsSimulatedOffline(simulated);
    });
    return unsubscribe;
  }, []);

  const simulateOffline = () => networkService.simulateOffline();
  const restoreOnline = () => networkService.restoreOnline();
  const toggleOffline = () => networkService.toggleSimulation();

  return {
    status,
    isOffline: status === 'offline',
    isSyncing: status === 'syncing',
    isSynced: status === 'synced',
    isOnline: status === 'online',
    isSimulatedOffline,
    simulateOffline,
    restoreOnline,
    toggleOffline,
  };
}
