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
  const isLossActive = groupGuardianIncident && (groupGuardianIncident.status === 'MONITORING' || groupGuardianIncident.status === 'ESCALATED_SOS');

  const formatTimer = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="bg-slate-900 border-2 border-amber-500/50 rounded-3xl p-5 shadow-2xl space-y-4 text-white">
      {/* Top Header Strip with Demo Tag */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-3.5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-amber-500 text-slate-950 flex items-center justify-center font-bold shadow-md shadow-amber-950">
            <Radio className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-black text-sm text-white">
                ⚠️ PROTOTYPE DEMONSTRATION CONTROLS
              </h3>
              <span className="text-[9px] font-mono font-bold uppercase bg-amber-500/20 text-amber-300 border border-amber-500/40 px-2 py-0.5 rounded-full">
                ADMIN & EVALUATORS ONLY
              </span>
            </div>
            <p className="text-xs text-slate-400">
              Evaluator controls for multi-member mesh heartbeat, group blackout, geo-fence breach, and 10-minute automated SOS escalation.
            </p>
          </div>
        </div>

        {/* Real GPS vs Simulated GPS Toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={toggleGpsMode}
            className={`px-3 py-1.5 rounded-xl text-xs font-extrabold transition-all border flex items-center gap-1.5 cursor-pointer ${
              isRealGpsMode
                ? 'bg-emerald-600 text-white border-emerald-500 shadow-md'
                : 'bg-slate-800 hover:bg-slate-750 text-slate-300 border-slate-700'
            }`}
          >
            <MapPin className="w-3.5 h-3.5" />
            <span>{isRealGpsMode ? '📍 REAL GPS (DEVICE)' : '🧪 SIMULATED GPS'}</span>
          </button>
        </div>
      </div>

      {/* Group Guardian Incident Status Bar (if active) */}
      {groupGuardianIncident && (
        <div className={`p-3.5 rounded-2xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 animate-in fade-in text-xs ${
          groupGuardianIncident.status === 'ESCALATED_SOS'
            ? 'bg-rose-950/60 border-rose-600 text-rose-200'
            : groupGuardianIncident.status === 'PARTIALLY_RESTORED'
            ? 'bg-amber-950/60 border-amber-500 text-amber-200'
            : 'bg-amber-950/40 border-amber-600 text-amber-200'
        }`}>
          <div className="flex items-center gap-3">
            <div className={`w-9 h-9 rounded-xl flex items-center justify-center font-bold shrink-0 ${
              groupGuardianIncident.status === 'ESCALATED_SOS' ? 'bg-rose-600 text-white animate-pulse' : 'bg-amber-600 text-white'
            }`}>
              {groupGuardianIncident.status === 'ESCALATED_SOS' ? <ShieldAlert className="w-5 h-5" /> : <Clock className="w-5 h-5" />}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-sm">
                  {groupGuardianIncident.status === 'ESCALATED_SOS'
                    ? '🆘 AUTOMATIC GROUP SOS ESCALATED'
                    : groupGuardianIncident.status === 'PARTIALLY_RESTORED'
                    ? '🟡 GROUP CONNECTIVITY PARTIALLY RESTORED'
                    : '🔴 GROUP-WIDE CONNECTIVITY LOST (5/5 OFFLINE)'}
                </span>
              </div>
              <p className="text-[11px] opacity-90 mt-0.5">
                Lead Last Known Fix: <strong>{groupGuardianIncident.lastKnownLeadLocation.latitude.toFixed(6)}, {groupGuardianIncident.lastKnownLeadLocation.longitude.toFixed(6)}</strong> • Nearest: <strong>{groupGuardianIncident.nearestResponseCenter?.name}</strong>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {groupGuardianIncident.status === 'MONITORING' && (
              <div className="px-3 py-1.5 bg-slate-900 border border-amber-500/60 rounded-xl flex items-center gap-1.5 font-mono font-black text-amber-400 text-sm">
                <Clock className="w-4 h-4 animate-spin" />
                <span>{formatTimer(groupGuardianIncident.remainingSeconds)}</span>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Main Simulation Control Buttons */}
      <div className="space-y-2">
        <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400 block">
          GROUP GUARDIAN PROTOCOL TRIGGERS:
        </span>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={resetGroupGuardian}
            className="px-3 py-2 bg-emerald-600/90 hover:bg-emerald-600 text-white rounded-xl text-xs font-bold transition-all shadow-xs flex items-center gap-1.5 cursor-pointer"
          >
            <Wifi className="w-3.5 h-3.5" />
            <span>ALL MEMBERS ONLINE</span>
          </button>

          <button
            type="button"
            onClick={simulateAllMembersNetworkLost}
            className={`px-3 py-2 rounded-xl text-xs font-bold transition-all shadow-xs flex items-center gap-1.5 cursor-pointer ${
              isLossActive
                ? 'bg-rose-600 text-white ring-2 ring-rose-400'
                : 'bg-rose-950/80 hover:bg-rose-900 text-rose-200 border border-rose-800'
            }`}
          >
            <WifiOff className="w-3.5 h-3.5" />
            <span>SIMULATE ALL NETWORK LOST (5/5)</span>
          </button>

          <button
            type="button"
            onClick={fastForwardTenMinutes}
            className="px-3 py-2 bg-amber-600 hover:bg-amber-500 text-slate-950 rounded-xl text-xs font-black transition-all shadow-xs flex items-center gap-1.5 cursor-pointer"
          >
            <FastForward className="w-3.5 h-3.5" />
            <span>FAST-FORWARD 10 MINUTES</span>
          </button>

          <button
            type="button"
            onClick={triggerAutomaticGroupSos}
            className="px-3 py-2 bg-rose-600 hover:bg-rose-500 text-white rounded-xl text-xs font-extrabold transition-all shadow-xs flex items-center gap-1.5 cursor-pointer"
          >
            <ShieldAlert className="w-3.5 h-3.5" />
            <span>TRIGGER TEST GROUP SOS</span>
          </button>

          <button
            type="button"
            onClick={resetGroupGuardian}
            className="px-3 py-2 bg-slate-800 hover:bg-slate-750 text-slate-300 border border-slate-700 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>RESET PROTOCOL</span>
          </button>
        </div>
      </div>

      {/* Terrain & Geo-Fence Simulation Triggers */}
      <div className="pt-2 border-t border-slate-800 space-y-2">
        <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400 block">
          SCENARIO SIMULATION (GEO-FENCE & SEPARATION):
        </span>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => triggerSimulationAction('separated')}
            className="px-3 py-1.5 bg-slate-800 hover:bg-amber-950 text-amber-300 border border-slate-700 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer"
          >
            <AlertTriangle className="w-3.5 h-3.5" />
            <span>Simulate Member Separation (Kabir 1.25km)</span>
          </button>

          <button
            type="button"
            onClick={() => triggerSimulationAction('high_risk_zone')}
            className="px-3 py-1.5 bg-slate-800 hover:bg-rose-950 text-rose-300 border border-slate-700 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer"
          >
            <AlertTriangle className="w-3.5 h-3.5" />
            <span>Enter High-Risk Ravine Zone</span>
          </button>

          <button
            type="button"
            onClick={generateOfflineEvents}
            className="px-3 py-1.5 bg-slate-800 hover:bg-sky-950 text-sky-300 border border-slate-700 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer"
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Generate 5 Offline Events</span>
          </button>
        </div>
      </div>

      {/* Individual Member Reconnect Controls */}
      <div className="pt-2 border-t border-slate-800 space-y-2">
        <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400 block">
          INDIVIDUAL MEMBER RECONNECT (TEST PARTIAL RECOVERY WITHOUT SOS):
        </span>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
          {members.map((member) => {
            const isOnline = member.networkStatus !== 'offline';

            return (
              <button
                key={member.id}
                type="button"
                onClick={() => reconnectMember(member.id)}
                className={`p-2.5 rounded-xl border text-left transition-all text-xs flex flex-col justify-between cursor-pointer ${
                  isOnline
                    ? 'bg-emerald-950/40 border-emerald-800 text-emerald-300'
                    : 'bg-slate-800 hover:bg-slate-750 border-slate-700 text-slate-300'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono font-bold text-[10px]">{member.id}</span>
                  <span className={`w-2 h-2 rounded-full ${isOnline ? 'bg-emerald-400' : 'bg-rose-500'}`} />
                </div>
                <span className="font-bold text-xs mt-1 truncate">{member.name.split(' ')[0]}</span>
                <span className="text-[9px] opacity-75">{isOnline ? '🟢 Online' : 'Reconnect →'}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
