import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { SafetyMap } from '../../components/common/SafetyMap';
import { 
  ShieldAlert, 
  Users, 
  UserCheck, 
  AlertTriangle, 
  Layers 
} from 'lucide-react';
import type { Alert } from '../../types';

export const OfficerDashboardPage: React.FC = () => {
  const { tourists, alerts, resolveAlert } = useApp();
  const [selectedAlert, setSelectedAlert] = useState<Alert | null>(alerts[0] || null);
  const [actionNotes, setActionNotes] = useState('');

  const shillongTourists = tourists.filter(t => t.tripId === 'NER-1024' || (t.lastKnownLocation.placeName || '').includes('Shillong'));
  const shillongAlerts = alerts.filter(a => a.status === 'active' && (a.groupId === 'NER-1024' || a.assignedArea === 'Shillong Sector'));

  const handleAcknowledge = (alertId: string) => {
    if (selectedAlert && selectedAlert.id === alertId) {
      setSelectedAlert({
        ...selectedAlert,
        authorityStatus: 'acknowledged',
        acknowledgedAt: new Date().toISOString(),
      });
    }
  };

  const handleMarkResponding = (alertId: string) => {
    if (selectedAlert && selectedAlert.id === alertId) {
      setSelectedAlert({
        ...selectedAlert,
        authorityStatus: 'responding',
        respondingAt: new Date().toISOString(),
        responderUnit: 'Shillong Police Patrol Unit #1',
      });
    }
  };

  const handleResolveAlert = (alertId: string) => {
    resolveAlert(alertId, actionNotes || 'Resolved by Inspector Ananya Singh (Shillong Post).');
    if (selectedAlert && selectedAlert.id === alertId) {
      setSelectedAlert({
        ...selectedAlert,
        status: 'resolved',
        authorityStatus: 'resolved',
        resolvedAt: new Date().toISOString(),
      });
    }
  };

  return (
    <div className="space-y-6">
      {/* Officer Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="text-xl sm:text-2xl font-black text-white tracking-tight">
              AREA SAFETY COMMAND
            </h1>
            <span className="text-xs font-mono font-bold bg-rose-600 text-white px-2.5 py-0.5 rounded-full">
              SHILLONG SECTOR
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-0.5">
            Assigned Officer: <strong>Inspector Ananya Singh</strong> (Badge #NER-POL-772) • State Police & SEOC Patrol
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="flex items-center gap-1.5 text-xs text-emerald-400 bg-emerald-950/80 border border-emerald-800 px-3 py-1.5 rounded-xl font-bold font-mono">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>PATROL ACTIVE (SECTOR-01)</span>
          </span>
        </div>
      </div>

      {/* 4 Summary Sector KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* 1. Sector Groups */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg flex items-center justify-between">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
              Nearby Groups
            </span>
            <div className="text-3xl font-extrabold text-white font-mono mt-1">
              4
            </div>
            <span className="text-[10px] text-emerald-400 font-medium">NER-1024, NER-1088, NER-1102</span>
          </div>
          <div className="w-12 h-12 rounded-xl bg-slate-800 text-brand-400 flex items-center justify-center border border-slate-700">
            <Users className="w-6 h-6" />
          </div>
        </div>

        {/* 2. Sector Tourists */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg flex items-center justify-between">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
              Nearby Tourists
            </span>
            <div className="text-3xl font-extrabold text-white font-mono mt-1">
              16
            </div>
            <span className="text-[10px] text-slate-400">Within Shillong Radius</span>
          </div>
          <div className="w-12 h-12 rounded-xl bg-slate-800 text-sky-400 flex items-center justify-center border border-slate-700">
            <UserCheck className="w-6 h-6" />
          </div>
        </div>

        {/* 3. Active Sector Alerts */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg flex items-center justify-between">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-rose-400 block">
              Active Alerts
            </span>
            <div className="text-3xl font-extrabold text-rose-500 font-mono mt-1">
              {shillongAlerts.length}
            </div>
            <span className="text-[10px] text-rose-400/80 font-medium">1 Panic • 1 Separation</span>
          </div>
          <div className="w-12 h-12 rounded-xl bg-rose-950/60 text-rose-500 flex items-center justify-center border border-rose-900">
            <ShieldAlert className="w-6 h-6 animate-pulse" />
          </div>
        </div>

        {/* 4. High Risk Corridors */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg flex items-center justify-between">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-amber-400 block">
              Hazard Zones
            </span>
            <div className="text-3xl font-extrabold text-amber-400 font-mono mt-1">
              2
            </div>
            <span className="text-[10px] text-amber-400/80">Mountain Ravine & Mist</span>
          </div>
          <div className="w-12 h-12 rounded-xl bg-amber-950/60 text-amber-400 flex items-center justify-center border border-amber-900">
            <AlertTriangle className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Main Grid: Tactical Map (7 cols) + Priority Incidents & Response Room (5 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column (7 cols): Shillong Tactical Map */}
        <div className="lg:col-span-7 bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg space-y-3 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-pulse" />
              <h3 className="font-extrabold text-sm text-white">SHILLONG TACTICAL RADAR FIX</h3>
            </div>
            <span className="font-mono text-xs text-slate-400">Center: 25.5788° N, 91.8933° E</span>
          </div>

          <SafetyMap
            tourists={shillongTourists}
            selectedTouristId={selectedAlert?.touristId || 'T-003'}
            height="h-96"
          />

          <div className="flex items-center justify-between text-[11px] text-slate-400 pt-1 border-t border-slate-800">
            <span>Primary coverage: Ward Lake, Elephant Falls, and Shillong Ridge Trails.</span>
            <span className="font-bold text-rose-400">Tactical Sector View</span>
          </div>
        </div>

        {/* Right Column (5 cols): PRIORITY INCIDENTS & TACTICAL DISPATCH CONSOLE */}
        <div className="lg:col-span-5 bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg space-y-4 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <ShieldAlert className="w-5 h-5 text-rose-500" />
                <h3 className="font-extrabold text-sm text-white">PRIORITY INCIDENTS</h3>
              </div>
              <span className="text-xs font-mono font-bold bg-rose-950 text-rose-300 px-2 py-0.5 rounded border border-rose-800">
                {shillongAlerts.length} Active in Sector
              </span>
            </div>

            {/* List of Shillong Alerts */}
            <div className="space-y-2.5">
              {shillongAlerts.map((al) => {
                const isSelected = selectedAlert?.id === al.id;
                const isPanic = al.type === 'sos' || al.type === 'panic_offline';

                return (
                  <div
                    key={al.id}
                    onClick={() => setSelectedAlert(al)}
                    className={`p-3 rounded-xl border transition-all cursor-pointer text-xs space-y-2 ${
                      isSelected
                        ? 'bg-rose-950/40 border-rose-500 shadow-md shadow-rose-950'
                        : 'bg-slate-855 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className={`text-[9px] font-mono font-bold uppercase px-2 py-0.5 rounded ${
                          isPanic ? 'bg-rose-600 text-white animate-pulse' : 'bg-amber-600 text-white'
                        }`}>
                          {isPanic ? '🆘 PANIC ALERT' : al.type.replace(/_/g, ' ')}
                        </span>
                        {al.isSyncedFromOffline && (
                          <span className="inline-flex items-center gap-1 text-[9px] font-bold uppercase font-mono px-1.5 py-0.2 rounded bg-amber-950 text-amber-300 border border-amber-800">
                            <Layers className="w-2.5 h-2.5" />
                            📶 Offline Event
                          </span>
                        )}
                      </div>
                      <span className="font-mono text-[10px] text-slate-400">
                        {new Date(al.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>

                    <p className="text-slate-200 text-xs font-medium line-clamp-2">
                      {al.message}
                    </p>

                    <div className="flex items-center justify-between text-[11px] text-slate-400 pt-1 border-t border-slate-800">
                      <span>Tourist: <strong className="text-white">{al.touristName || 'Kabir Shah'}</strong> ({al.groupId})</span>
                      <span className="font-bold text-rose-400">Distance: ~2.4 km</span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Tactical 4-Stage Operational Response Room */}
            {selectedAlert && (
              <div className="p-4 bg-slate-850 rounded-2xl border border-slate-800 space-y-3 text-xs">
                <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                  <span className="font-bold text-white text-xs">Tactical Officer Response Room</span>
                  <span className="font-mono font-bold text-rose-400">{selectedAlert.id}</span>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => handleAcknowledge(selectedAlert.id)}
                    disabled={selectedAlert.authorityStatus !== 'new'}
                    className={`py-2 px-2 rounded-lg text-[10px] font-bold transition-all ${
                      selectedAlert.authorityStatus === 'new'
                        ? 'bg-amber-500 hover:bg-amber-400 text-slate-950 cursor-pointer'
                        : 'bg-slate-800 text-slate-500 cursor-not-allowed'
                    }`}
                  >
                    1. ACKNOWLEDGE
                  </button>

                  <button
                    type="button"
                    onClick={() => handleMarkResponding(selectedAlert.id)}
                    disabled={selectedAlert.authorityStatus !== 'acknowledged'}
                    className={`py-2 px-2 rounded-lg text-[10px] font-bold transition-all ${
                      selectedAlert.authorityStatus === 'acknowledged'
                        ? 'bg-sky-600 hover:bg-sky-500 text-white cursor-pointer shadow-md'
                        : 'bg-slate-800 text-slate-500 cursor-not-allowed'
                    }`}
                  >
                    2. RESPONDING
                  </button>

                  <button
                    type="button"
                    onClick={() => handleResolveAlert(selectedAlert.id)}
                    disabled={selectedAlert.authorityStatus === 'resolved'}
                    className={`py-2 px-2 rounded-lg text-[10px] font-bold transition-all ${
                      selectedAlert.authorityStatus === 'responding' || selectedAlert.authorityStatus === 'acknowledged'
                        ? 'bg-emerald-600 hover:bg-emerald-500 text-white cursor-pointer shadow-md'
                        : 'bg-slate-800 text-slate-500 cursor-not-allowed'
                    }`}
                  >
                    3. RESOLVE
                  </button>
                </div>

                <input
                  type="text"
                  value={actionNotes}
                  onChange={(e) => setActionNotes(e.target.value)}
                  placeholder="Officer dispatch log (e.g. Unit #1 reached tourist coordinates)..."
                  className="w-full px-3 py-1.5 bg-slate-900 border border-slate-700 rounded-lg text-xs text-white placeholder-slate-500 focus:outline-hidden"
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
