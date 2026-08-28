import React from 'react';
import { useApp } from '../../context/AppContext';
import { 
  WifiOff, 
  Wifi, 
  FastForward, 
  ShieldAlert, 
  RotateCcw, 
  Radio, 
  MapPin, 
  Clock,
  Layers,
  AlertTriangle
} from 'lucide-react';

export const GuardianSimulationBar: React.FC = () => {
  const { 
    groupGuardianIncident, 
    simulateAllMembersNetworkLost, 
    reconnectMember, 
    fastForwardTenMinutes, 
    triggerAutomaticGroupSos, 
    resetGroupGuardian, 
    isRealGpsMode, 
    toggleGpsMode, 
    tourists,
    currentGroup,
    triggerSimulationAction,
    generateOfflineEvents
  } = useApp();

  const members = tourists.filter(t => currentGroup.memberIds.includes(t.id));

  const formatTimer = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded p-4 space-y-4 text-white">
      {/* Top Header Strip with Demo Tag */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded bg-amber-500 text-slate-950 flex items-center justify-center font-bold">
            <Radio className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-bold text-xs text-white">
                PROTOTYPE DEMONSTRATION CONTROLS
              </h3>
              <span className="text-[9px] font-mono font-bold uppercase bg-amber-500/20 text-amber-300 border border-amber-500/40 px-1.5 py-0.2 rounded">
                COLLEGE DEMO HARNESS
              </span>
            </div>
            <p className="text-[11px] text-slate-400">
              Simulate 5-member mesh heartbeat, group blackout, geo-fence breach, and 10-minute automated SOS escalation.
            </p>
          </div>
        </div>

        {/* Real GPS vs Simulated GPS Toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={toggleGpsMode}
            className={`px-3 py-1.5 rounded text-xs font-bold transition-colors border flex items-center gap-1.5 cursor-pointer ${
              isRealGpsMode
                ? 'bg-emerald-700 text-white border-emerald-600 shadow-xs'
                : 'bg-slate-800 hover:bg-slate-700 text-slate-300 border-slate-700'
            }`}
          >
            <MapPin className="w-3.5 h-3.5" />
            <span>{isRealGpsMode ? 'REAL GPS (DEVICE)' : '🧪 SIMULATED GPS'}</span>
          </button>
        </div>
      </div>

      {/* Group Guardian Incident Status Bar (if active) */}
      {groupGuardianIncident && (
        <div className={`p-3 rounded border flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 text-xs ${
          groupGuardianIncident.status === 'ESCALATED_SOS'
            ? 'bg-rose-950/60 border-rose-600 text-rose-200'
            : groupGuardianIncident.status === 'PARTIALLY_RESTORED'
            ? 'bg-amber-950/60 border-amber-500 text-amber-200'
            : 'bg-amber-950/40 border-amber-600 text-amber-200'
        }`}>
          <div className="flex items-center gap-2.5">
            <div className={`w-7 h-7 rounded flex items-center justify-center font-bold shrink-0 ${
              groupGuardianIncident.status === 'ESCALATED_SOS' ? 'bg-rose-600 text-white animate-pulse' : 'bg-amber-600 text-white'
            }`}>
              {groupGuardianIncident.status === 'ESCALATED_SOS' ? <ShieldAlert className="w-4 h-4" /> : <Clock className="w-4 h-4" />}
            </div>
            <div>
              <div className="font-bold text-xs">
                {groupGuardianIncident.status === 'ESCALATED_SOS'
                  ? 'AUTOMATIC GROUP SOS ESCALATED'
                  : groupGuardianIncident.status === 'PARTIALLY_RESTORED'
                  ? 'GROUP CONNECTIVITY PARTIALLY RESTORED'
                  : 'GROUP-WIDE CONNECTIVITY LOST (5/5 OFFLINE)'}
              </div>
              <p className="text-[10px] opacity-90 font-mono mt-0.5">
                Lead Last Fix: {groupGuardianIncident.lastKnownLeadLocation.latitude.toFixed(6)}, {groupGuardianIncident.lastKnownLeadLocation.longitude.toFixed(6)} • Help Post: {groupGuardianIncident.nearestResponseCenter?.name}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {groupGuardianIncident.status === 'MONITORING' && (
              <div className="px-2.5 py-1 bg-slate-900 border border-amber-500/60 rounded flex items-center gap-1.5 font-mono font-bold text-amber-400 text-xs">
                <Clock className="w-3.5 h-3.5" />
                <span>{formatTimer(groupGuardianIncident.remainingSeconds)}</span>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Main Simulation Control Buttons */}
      <div className="space-y-2">
        <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400 block">
          1. GROUP GUARDIAN PROTOCOL SIMULATION:
        </span>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={resetGroupGuardian}
            className="px-3 py-1.5 bg-emerald-700 hover:bg-emerald-600 text-white rounded text-xs font-bold transition-colors shadow-xs flex items-center gap-1.5 cursor-pointer"
          >
            <Wifi className="w-3.5 h-3.5" />
            <span>ALL MEMBERS ONLINE</span>
          </button>

          <button
            type="button"
            onClick={simulateAllMembersNetworkLost}
            className="px-3 py-1.5 bg-rose-900/90 hover:bg-rose-800 text-rose-100 border border-rose-700 rounded text-xs font-bold transition-colors shadow-xs flex items-center gap-1.5 cursor-pointer"
          >
            <WifiOff className="w-3.5 h-3.5 text-rose-300" />
            <span>SIMULATE ALL 5 OFFLINE (BLACKOUT)</span>
          </button>

          <button
            type="button"
            onClick={fastForwardTenMinutes}
            className="px-3 py-1.5 bg-amber-700 hover:bg-amber-600 text-white rounded text-xs font-bold transition-colors shadow-xs flex items-center gap-1.5 cursor-pointer"
          >
            <FastForward className="w-3.5 h-3.5" />
            <span>FAST FORWARD 10 MINUTES</span>
          </button>

          <button
            type="button"
            onClick={triggerAutomaticGroupSos}
            className="px-3 py-1.5 bg-rose-700 hover:bg-rose-600 text-white rounded text-xs font-bold transition-colors shadow-xs flex items-center gap-1.5 cursor-pointer"
          >
            <ShieldAlert className="w-3.5 h-3.5" />
            <span>FORCE GROUP SOS</span>
          </button>
        </div>
      </div>

      {/* Member Reconnect Buttons */}
      <div className="space-y-1.5 pt-2 border-t border-slate-800">
        <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400 block">
          2. RECONNECT INDIVIDUAL MEMBERS (TEST PARTIAL RECOVERY):
        </span>
        <div className="flex flex-wrap items-center gap-1.5">
          {members.map((m) => {
            const isOnline = m.networkStatus !== 'offline';
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => reconnectMember(m.id)}
                className={`px-2.5 py-1 rounded text-xs font-mono font-bold transition-colors flex items-center gap-1 cursor-pointer ${
                  isOnline
                    ? 'bg-emerald-950 text-emerald-300 border border-emerald-800'
                    : 'bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700'
                }`}
              >
                <span>{m.name.split(' ')[0]}</span>
                <span>{isOnline ? '●' : '○'}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Scenario Triggers */}
      <div className="space-y-1.5 pt-2 border-t border-slate-800">
        <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400 block">
          3. SCENARIO TRIGGERS (SAFETY SCORE, GEOFENCE, SEPARATION, OFFLINE QUEUE):
        </span>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => triggerSimulationAction('separated')}
            className="px-2.5 py-1 rounded bg-amber-950/80 hover:bg-amber-900 text-amber-300 border border-amber-800 text-xs font-semibold flex items-center gap-1 cursor-pointer"
          >
            <AlertTriangle className="w-3 h-3 text-amber-400" />
            <span>Simulate Member Separation (Kabir Shah &gt; 500m)</span>
          </button>

          <button
            type="button"
            onClick={() => triggerSimulationAction('high_risk_zone')}
            className="px-2.5 py-1 rounded bg-rose-950/80 hover:bg-rose-900 text-rose-300 border border-rose-800 text-xs font-semibold flex items-center gap-1 cursor-pointer"
          >
            <AlertTriangle className="w-3 h-3 text-rose-400" />
            <span>Simulate High Risk Zone (Elephant Falls Ridge)</span>
          </button>

          <button
            type="button"
            onClick={() => triggerSimulationAction('restricted_zone')}
            className="px-2.5 py-1 rounded bg-rose-950/80 hover:bg-rose-900 text-rose-300 border border-rose-800 text-xs font-semibold flex items-center gap-1 cursor-pointer"
          >
            <ShieldAlert className="w-3 h-3 text-rose-400" />
            <span>Simulate Restricted Zone (Border Buffer)</span>
          </button>

          <button
            type="button"
            onClick={generateOfflineEvents}
            className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 text-xs font-semibold flex items-center gap-1 cursor-pointer"
          >
            <Layers className="w-3 h-3 text-slate-400" />
            <span>Queue 3 Offline Events</span>
          </button>

          <button
            type="button"
            onClick={() => triggerSimulationAction('reset')}
            className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 text-xs font-semibold flex items-center gap-1 cursor-pointer"
          >
            <RotateCcw className="w-3 h-3 text-slate-400" />
            <span>Reset Demo State</span>
          </button>
        </div>
      </div>
    </div>
  );
};
