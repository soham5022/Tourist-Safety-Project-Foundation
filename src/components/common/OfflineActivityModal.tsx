import React from 'react';
import { useOfflineQueue } from '../../hooks/useOfflineQueue';
import { useNetworkStatus } from '../../hooks/useNetworkStatus';
import { 
  Radio, 
  RotateCw, 
  CheckCircle2, 
  Clock, 
  MapPin, 
  ShieldAlert, 
  Navigation, 
  Activity, 
  Trash2, 
  X,
  Layers
} from 'lucide-react';

interface OfflineActivityModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const OfflineActivityModal: React.FC<OfflineActivityModalProps> = ({
  isOpen,
  onClose,
}) => {
  const { events, pendingCount, syncedCount, failedCount, syncProgress, syncNow, clearQueue } = useOfflineQueue();
  const { isOffline, isSyncing } = useNetworkStatus();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl border border-slate-200 shadow-elevated w-full max-w-2xl max-h-[85vh] flex flex-col overflow-hidden animate-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-slate-100 flex items-center justify-between bg-slate-50/80">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-brand-50 text-brand-700 flex items-center justify-center font-bold">
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-extrabold text-base text-slate-900">Offline Activity & Sync Queue</h3>
                <span className="text-[10px] font-bold uppercase font-mono px-2 py-0.5 rounded bg-brand-100 text-brand-800">
                  ASTRA-MESH
                </span>
              </div>
              <p className="text-xs text-slate-500">
                Locally registered safety events stored on device while disconnected.
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200 flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Sync Progress Bar if Active */}
        {syncProgress && (
          <div className="p-3.5 bg-sky-50 border-b border-sky-100 space-y-1.5 animate-in fade-in">
            <div className="flex items-center justify-between text-xs font-bold text-sky-900">
              <span className="flex items-center gap-1.5">
                <RotateCw className="w-3.5 h-3.5 animate-spin text-sky-600" />
                {syncProgress.statusText}
              </span>
              <span>{syncProgress.percentage}%</span>
            </div>
            <div className="w-full bg-sky-200 rounded-full h-2 overflow-hidden">
              <div
                className="bg-sky-600 h-full transition-all duration-300 rounded-full"
                style={{ width: `${syncProgress.percentage}%` }}
              />
            </div>
          </div>
        )}

        {/* KPI Summary Strip */}
        <div className="grid grid-cols-3 gap-3 p-4 bg-slate-100/60 border-b border-slate-200 text-xs">
          <div className="p-2.5 bg-white rounded-xl border border-slate-200 shadow-2xs">
            <span className="text-[10px] font-bold uppercase tracking-wider text-amber-600 block">Pending Sync</span>
            <span className="text-xl font-extrabold text-amber-600">{pendingCount}</span>
          </div>

          <div className="p-2.5 bg-white rounded-xl border border-slate-200 shadow-2xs">
            <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-600 block">Synchronized</span>
            <span className="text-xl font-extrabold text-emerald-600">{syncedCount}</span>
          </div>

          <div className="p-2.5 bg-white rounded-xl border border-slate-200 shadow-2xs">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">Failed / Retries</span>
            <span className="text-xl font-extrabold text-slate-700">{failedCount}</span>
          </div>
        </div>

        {/* Event List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-2.5 divide-y divide-slate-100">
          {events.length === 0 ? (
            <div className="py-12 text-center space-y-2">
              <CheckCircle2 className="w-10 h-10 text-emerald-500 mx-auto" />
              <h4 className="font-bold text-sm text-slate-800">Offline Queue Empty</h4>
              <p className="text-xs text-slate-400 max-w-xs mx-auto">
                No local events pending synchronization. All telemetry is synced with central dispatch.
              </p>
            </div>
          ) : (
            events.map((event) => {
              const isSyncing = event.status === 'syncing';
              const isSynced = event.status === 'synced';

              return (
                <div key={event.id} className="pt-2.5 first:pt-0 flex items-start justify-between gap-3 text-xs">
                  <div className="flex items-start gap-2.5">
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 font-bold ${
                      event.type === 'PANIC_ALERT'
                        ? 'bg-rose-100 text-rose-700'
                        : event.type === 'GEOFENCE_ALERT'
                        ? 'bg-amber-100 text-amber-800'
                        : event.type === 'GROUP_SEPARATION'
                        ? 'bg-amber-100 text-amber-800'
                        : 'bg-slate-100 text-slate-700'
                    }`}>
                      {event.type === 'PANIC_ALERT' ? (
                        <ShieldAlert className="w-4 h-4" />
                      ) : event.type === 'GEOFENCE_ALERT' ? (
                        <Radio className="w-4 h-4" />
                      ) : event.type === 'GROUP_SEPARATION' ? (
                        <Navigation className="w-4 h-4" />
                      ) : (
                        <Activity className="w-4 h-4" />
                      )}
                    </div>

                    <div className="space-y-0.5">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-slate-900">
                          {event.type.replace(/_/g, ' ')}
                        </span>
                        <span className="font-mono text-[10px] text-slate-400 bg-slate-100 px-1 rounded">
                          {event.id}
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5 text-slate-500 text-[11px]">
                        <MapPin className="w-3 h-3 text-slate-400 shrink-0" />
                        <span className="truncate max-w-xs">{event.location.placeName || 'Shillong Trail Fix'}</span>
                      </div>
                      <div className="flex items-center gap-1 text-[10px] text-slate-400">
                        <Clock className="w-2.5 h-2.5" />
                        <span>Created: {new Date(event.createdAt).toLocaleTimeString()}</span>
                        {event.syncedAt && (
                          <span className="text-emerald-600 font-medium">
                            • Synced: {new Date(event.syncedAt).toLocaleTimeString()}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div>
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                      isSynced
                        ? 'bg-emerald-100 text-emerald-800'
                        : isSyncing
                        ? 'bg-sky-100 text-sky-800 animate-pulse'
                        : 'bg-amber-100 text-amber-800'
                    }`}>
                      {event.status}
                    </span>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer Actions */}
        <div className="p-4 border-t border-slate-200 bg-slate-50 flex items-center justify-between gap-2">
          <button
            onClick={clearQueue}
            className="px-3 py-2 text-xs font-semibold text-slate-600 hover:text-rose-600 flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Clear Queue</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              onClick={onClose}
              className="px-4 py-2 bg-white border border-slate-200 hover:bg-slate-100 text-slate-700 rounded-xl text-xs font-semibold transition-colors cursor-pointer"
            >
              Close
            </button>

            <button
              onClick={() => syncNow()}
              disabled={isOffline || pendingCount === 0 || isSyncing}
              className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all shadow-xs cursor-pointer ${
                isOffline || pendingCount === 0 || isSyncing
                  ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
                  : 'bg-brand-600 hover:bg-brand-500 text-white'
              }`}
            >
              <RotateCw className={`w-3.5 h-3.5 ${isSyncing ? 'animate-spin' : ''}`} />
              <span>{isSyncing ? 'Syncing...' : isOffline ? 'Cannot Sync Offline' : 'Sync Now'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
