import React, { useState } from 'react';
import { cn } from '../../lib/utils';
import { useNetworkStatus } from '../../hooks/useNetworkStatus';
import { useOfflineQueue } from '../../hooks/useOfflineQueue';
import { OfflineActivityModal } from './OfflineActivityModal';
import { 
  Wifi, 
  WifiOff, 
  RotateCw, 
  CheckCircle2, 
  Layers
} from 'lucide-react';

interface OfflineIndicatorProps {
  showToggle?: boolean;
  className?: string;
  compact?: boolean;
}

export const OfflineIndicator: React.FC<OfflineIndicatorProps> = ({
  showToggle = false,
  className,
  compact = false,
}) => {
  const { isOffline, isSyncing, isSynced, toggleOffline } = useNetworkStatus();
  const { pendingCount, syncProgress } = useOfflineQueue();
  const [modalOpen, setModalOpen] = useState(false);

  // Status Styling & Text
  let badgeColor = 'bg-emerald-50 text-emerald-800 border-emerald-200';
  let dotColor = 'bg-emerald-500';
  let label = 'ONLINE';
  let Icon = Wifi;

  if (isOffline) {
    badgeColor = 'bg-rose-50 text-rose-800 border-rose-200';
    dotColor = 'bg-rose-500 animate-pulse';
    label = pendingCount > 0 ? `OFFLINE MODE (${pendingCount} Pending)` : 'OFFLINE MODE';
    Icon = WifiOff;
  } else if (isSyncing) {
    badgeColor = 'bg-sky-50 text-sky-800 border-sky-200';
    dotColor = 'bg-sky-500';
    label = syncProgress ? `SYNCING ${syncProgress.percentage}%` : `SYNCING ${pendingCount} EVENTS...`;
    Icon = RotateCw;
  } else if (isSynced) {
    badgeColor = 'bg-emerald-50 text-emerald-800 border-emerald-200';
    dotColor = 'bg-emerald-500';
    label = 'ALL EVENTS SYNCED';
    Icon = CheckCircle2;
  }

  if (compact) {
    return (
      <>
        <div className={cn('flex items-center gap-2', className)}>
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className={cn(
              'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold border transition-all cursor-pointer shadow-2xs hover:opacity-90',
              badgeColor
            )}
            title="Click to view Offline Activity & Sync Queue"
          >
            <span className={cn('w-2 h-2 rounded-full', dotColor)} />
            <Icon className={cn('w-3 h-3', isSyncing && 'animate-spin')} />
            <span>{label}</span>
          </button>

          {showToggle && (
            <button
              type="button"
              onClick={toggleOffline}
              className="text-[10px] font-bold text-slate-500 hover:text-slate-800 px-2 py-0.5 rounded bg-slate-100 hover:bg-slate-200 border border-slate-200 transition-colors cursor-pointer"
            >
              {isOffline ? 'Restore Signal' : 'Simulate No Signal'}
            </button>
          )}
        </div>

        <OfflineActivityModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
      </>
    );
  }

  return (
    <>
      <div className={cn('p-3 rounded-xl border flex items-center justify-between gap-3 text-xs', badgeColor, className)}>
        <div className="flex items-center gap-2.5">
          <div className="p-1.5 rounded-lg bg-white/60 shadow-2xs">
            <Icon className={cn('w-4 h-4', isSyncing && 'animate-spin')} />
          </div>
          <div>
            <div className="flex items-center gap-1.5 font-extrabold">
              <span className={cn('w-2 h-2 rounded-full', dotColor)} />
              <span>{label}</span>
            </div>
            <p className="text-[11px] opacity-80 mt-0.5">
              {isOffline
                ? `${pendingCount} events stored locally on device. Will auto-sync when signal returns.`
                : isSyncing
                ? 'Transmitting cached events to Central Emergency Store...'
                : 'Connected to North-East Region Satellite & 4G Relay.'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="px-2.5 py-1 bg-white/80 hover:bg-white text-slate-800 rounded-lg text-[11px] font-bold border border-black/5 transition-all shadow-2xs flex items-center gap-1 cursor-pointer"
          >
            <Layers className="w-3 h-3" />
            <span>Queue ({pendingCount})</span>
          </button>

          {showToggle && (
            <button
              type="button"
              onClick={toggleOffline}
              className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-white rounded-lg text-[11px] font-bold transition-colors cursor-pointer"
            >
              {isOffline ? 'Restore Network' : 'Cut Signal'}
            </button>
          )}
        </div>
      </div>

      <OfflineActivityModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  );
};
