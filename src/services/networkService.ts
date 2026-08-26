import type { NetworkStatus } from '../types';

type NetworkListener = (status: NetworkStatus, isSimulated: boolean) => void;

class NetworkService {
  private static instance: NetworkService;
  private currentStatus: NetworkStatus = 'online';
  private isSimulatedOffline = false;
  private listeners: Set<NetworkListener> = new Set();

  private constructor() {
    if (typeof window !== 'undefined') {
      // Check real browser network
      this.currentStatus = navigator.onLine ? 'online' : 'offline';

      window.addEventListener('online', () => {
        if (!this.isSimulatedOffline) {
          this.setStatus('online');
        }
      });

      window.addEventListener('offline', () => {
        this.setStatus('offline');
      });
    }
  }

  public static getInstance(): NetworkService {
    if (!NetworkService.instance) {
      NetworkService.instance = new NetworkService();
    }
    return NetworkService.instance;
  }

  public getStatus(): NetworkStatus {
    return this.currentStatus;
  }

  public getIsSimulatedOffline(): boolean {
    return this.isSimulatedOffline;
  }

  public setStatus(status: NetworkStatus) {
    this.currentStatus = status;
    this.notify();
  }

  public simulateOffline() {
    this.isSimulatedOffline = true;
    this.setStatus('offline');
  }

  public restoreOnline() {
    this.isSimulatedOffline = false;
    this.setStatus('online');
  }

  public toggleSimulation(): boolean {
    if (this.isSimulatedOffline) {
      this.restoreOnline();
      return false;
    } else {
      this.simulateOffline();
      return true;
    }
  }

  public subscribe(listener: NetworkListener): () => void {
    this.listeners.add(listener);
    listener(this.currentStatus, this.isSimulatedOffline);
    return () => {
      this.listeners.delete(listener);
    };
  }

  private notify() {
    this.listeners.forEach((listener) => listener(this.currentStatus, this.isSimulatedOffline));
  }
}

export const networkService = NetworkService.getInstance();
