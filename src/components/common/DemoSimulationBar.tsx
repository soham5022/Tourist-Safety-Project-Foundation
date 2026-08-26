import React, { useState } from 'react';
import type { DemoSimulationAction } from '../../types';
import { useNetworkStatus } from '../../hooks/useNetworkStatus';
import { useOfflineQueue } from '../../hooks/useOfflineQueue';
import { DemoResetModal } from './DemoResetModal';
import { 
  Activity, 
  RotateCcw, 
  AlertTriangle, 
  ShieldAlert, 
  HeartHandshake, 
  Radio, 
  Compass, 
  CheckCircle2,
  WifiOff,
  Wifi,
  Layers
} from 'lucide-react';

interface DemoSimulationBarProps {
  currentAction: DemoSimulationAction;
  onSelectAction: (action: DemoSimulationAction) => void;
  className?: string;
}

export const DemoSimulationBar: React.FC<DemoSimulationBarProps> = ({
  currentAction,
  onSelectAction,
  className,
}) => {
  const { isOffline, isSyncing } = useNetworkStatus();
  const { pendingCount } = useOfflineQueue();
  const [resetModalOpen, setResetModalOpen] = useState(false);

  return (
    <>
      <div
        className={`bg-gradient-to-r from-slate-900 via-slate-850 to-brand-950 text-white rounded-2xl p-4 sm:p-5 border border-slate-700 shadow-card space-y-4 ${className}`}
      >
        {/* Header with clear prototype label */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-brand-500/20 text-brand-400 border border-brand-500/30 flex items-center justify-center">
              <Activity className="w-4 h-4 animate-pulse" />
            </div>
            <div>
              <h4 className="font-extrabold text-sm text-slate-100 flex items-center gap-2">
                <span>PROTOTYPE DEMO CONTROLS</span>
                <span className="text-[9px] uppercase font-mono font-bold bg-brand-900 text-brand-300 border border-brand-700 px-1.5 py-0.2 rounded">
                  SIH Evaluator Engine
                </span>
              </h4>
              <p className="text-[11px] text-slate-400">
                Reliably demonstrate Offline Mode, Automatic Syncing, Geo-Fencing, and Group Separation without real GPS movement.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setResetModalOpen(true)}
            className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-750 text-slate-200 border border-slate-600 text-xs font-bold flex items-center gap-1.5 transition-all shadow-xs cursor-pointer self-start sm:self-auto hover:scale-105"
          >
            <RotateCcw className="w-3.5 h-3.5 text-emerald-400" />
            <span>Reset Demo</span>
          </button>
        </div>

        {/* SECTION 1: PHASE 4 OFFLINE-FIRST & SYNC CONTROLS (Task 17 Highlight) */}
        <div className="space-y-1.5">
          <span className="text-[10px] font-mono uppercase font-bold tracking-wider text-brand-400 block">
            Offline-First & Auto-Sync Engine
          </span>
          <div className="flex flex-wrap items-center gap-2">
            {/* SIMULATE NO SIGNAL */}
            <button
              type="button"
              onClick={() => onSelectAction('simulate_offline')}
              className={`px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 shadow-xs ${
                isOffline
                  ? 'bg-rose-600 text-white ring-2 ring-rose-400/40 shadow-rose-900/40'
                  : 'bg-slate-800/90 hover:bg-slate-750 text-slate-200 border border-slate-700'
              }`}
            >
              <WifiOff className="w-3.5 h-3.5 text-rose-300" />
              <span>Simulate No Signal (🔴 Offline)</span>
            </button>

            {/* RESTORE NETWORK */}
            <button
              type="button"
              onClick={() => onSelectAction('restore_network')}
              className={`px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 shadow-xs ${
                !isOffline && !isSyncing
                  ? 'bg-emerald-600 text-white ring-2 ring-emerald-400/40 shadow-emerald-900/40'
                  : isSyncing
                  ? 'bg-sky-600 text-white animate-pulse'
                  : 'bg-slate-800/90 hover:bg-slate-750 text-slate-200 border border-slate-700'
              }`}
            >
              <Wifi className="w-3.5 h-3.5 text-emerald-300" />
              <span>Restore Network & Auto-Sync (🟢 Online)</span>
            </button>

            {/* GENERATE OFFLINE EVENTS */}
            <button
              type="button"
              onClick={() => onSelectAction('generate_offline_events')}
              className="px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 bg-brand-700 hover:bg-brand-600 text-white border border-brand-500/30 shadow-xs"
            >
              <Layers className="w-3.5 h-3.5 text-brand-200" />
              <span>Generate 5 Offline Events ({pendingCount} Pending)</span>
            </button>
          </div>
        </div>

        {/* SECTION 2: PHASE 3 MOVEMENT & RISK SCENARIO CONTROLS */}
        <div className="space-y-1.5 pt-1 border-t border-slate-800/80">
          <span className="text-[10px] font-mono uppercase font-bold tracking-wider text-slate-400 block">
            Movement & Risk Geo-Fence Scenarios
          </span>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => onSelectAction('normal')}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1 shadow-xs ${
                currentAction === 'normal'
                  ? 'bg-emerald-700 text-white'
                  : 'bg-slate-800 hover:bg-slate-750 text-slate-300 border border-slate-700'
              }`}
            >
              <CheckCircle2 className="w-3 h-3 text-emerald-300" />
              <span>Normal Group</span>
            </button>

            <button
              type="button"
              onClick={() => onSelectAction('separated')}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1 shadow-xs ${
                currentAction === 'separated'
                  ? 'bg-amber-600 text-white'
                  : 'bg-slate-800 hover:bg-slate-750 text-slate-300 border border-slate-700'
              }`}
            >
              <AlertTriangle className="w-3 h-3 text-amber-300" />
              <span>Move Tourist Away (1.25 km)</span>
            </button>

            <button
              type="button"
              onClick={() => onSelectAction('caution_zone')}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1 shadow-xs ${
                currentAction === 'caution_zone'
                  ? 'bg-amber-600 text-white'
                  : 'bg-slate-800 hover:bg-slate-750 text-slate-300 border border-slate-700'
              }`}
            >
              <Compass className="w-3 h-3 text-amber-300" />
              <span>Enter Caution Zone</span>
            </button>

            <button
              type="button"
              onClick={() => onSelectAction('high_risk_zone')}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1 shadow-xs ${
                currentAction === 'high_risk_zone'
                  ? 'bg-rose-600 text-white'
                  : 'bg-slate-800 hover:bg-slate-750 text-slate-300 border border-slate-700'
              }`}
            >
              <ShieldAlert className="w-3 h-3 text-rose-300" />
              <span>Enter High-Risk Zone</span>
            </button>

            <button
              type="button"
              onClick={() => onSelectAction('restricted_zone')}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1 shadow-xs ${
                currentAction === 'restricted_zone'
                  ? 'bg-red-800 text-white'
                  : 'bg-slate-800 hover:bg-slate-750 text-slate-300 border border-slate-700'
              }`}
            >
              <Radio className="w-3 h-3 text-red-300" />
              <span>Enter Restricted Zone</span>
            </button>

            <button
              type="button"
              onClick={() => onSelectAction('assistance')}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1 shadow-xs ${
                currentAction === 'assistance'
                  ? 'bg-amber-600 text-white'
                  : 'bg-slate-800 hover:bg-slate-750 text-slate-300 border border-slate-700'
              }`}
            >
              <HeartHandshake className="w-3 h-3 text-amber-300" />
              <span>Trigger Assistance</span>
            </button>
          </div>
        </div>
      </div>

      <DemoResetModal
        isOpen={resetModalOpen}
        onClose={() => setResetModalOpen(false)}
        onConfirm={() => onSelectAction('reset_offline_demo')}
      />
    </>
  );
};
