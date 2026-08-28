import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { SafetyMap } from '../../components/common/SafetyMap';
import { 
  ShieldAlert, 
  Clock, 
  Radio
} from 'lucide-react';
import type { Alert } from '../../types';

export const OfficerDashboardPage: React.FC = () => {
  const { 
    tourists, 
    alerts, 
    resolveAlert, 
    groupGuardianIncident, 
    currentGroup,
    groupSafetyEvaluation
  } = useApp();
  
  const [selectedAlert, setSelectedAlert] = useState<Alert | null>(alerts[0] || null);
  const [actionNotes, setActionNotes] = useState('');

  const shillongTourists = tourists.filter(t => t.tripId === 'NER-1024' || (t.lastKnownLocation.placeName || '').includes('Shillong'));
  const shillongAlerts = alerts.filter(a => a.status === 'active' && (a.groupId === 'NER-1024' || a.assignedArea === 'Shillong Sector'));

  const connectivityAlerts = alerts.filter(a => a.type === 'offline_timeout' || a.type === 'group_connectivity_loss' || a.type === 'group_connectivity_sos' || a.type === 'member_separated');
  const panicAlerts = alerts.filter(a => a.type === 'sos' || a.type === 'panic_offline' || a.type === 'group_emergency' || a.type === 'group_connectivity_sos');
  const groupsAtRiskCount = groupSafetyEvaluation.groupStatus !== 'safe' || groupGuardianIncident ? 1 : 0;

  const leadMember = tourists.find(t => t.id === currentGroup.leaderId || t.role === 'GROUP_LEAD') || tourists[0];
  const leadLocation = leadMember.lastSynchronizedLocation || leadMember.lastKnownLocation;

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
        responderUnit: 'Shillong Patrol Unit #1',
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

  const formatTimer = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="space-y-4 max-w-6xl mx-auto pb-8">
      {/* Officer Command Header */}
      <div className="bg-white border border-slate-300 rounded p-4 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="space-y-0.5">
          <div className="flex items-center gap-2">
            <h1 className="font-extrabold text-base text-slate-900 tracking-tight">
              AREA SAFETY COMMAND
            </h1>
            <span className="text-slate-400">|</span>
            <span className="text-xs font-mono font-bold text-rose-800 bg-rose-50 border border-rose-200 px-2 py-0.5 rounded">
              SHILLONG SECTOR
            </span>
          </div>
          <p className="text-xs text-slate-500">
            Assigned Area: <strong>Shillong Sector</strong> • Officer on Duty: <strong>Inspector Ananya Singh</strong> (Badge #NER-POL-772)
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="flex items-center gap-1.5 text-xs text-emerald-800 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded font-bold font-mono">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            <span>SECTOR PATROL ACTIVE</span>
          </span>
        </div>
      </div>

      {/* Group Guardian Incident Notification Banner */}
      {groupGuardianIncident && (
        <div className={`p-3.5 rounded border text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs ${
          groupGuardianIncident.status === 'ESCALATED_SOS'
            ? 'bg-rose-50 border-rose-400 text-rose-950'
            : 'bg-amber-50 border-amber-400 text-amber-950'
        }`}>
          <div className="flex items-center gap-3">
            <Radio className="w-5 h-5 text-rose-600 shrink-0 animate-pulse" />
            <div className="space-y-0.5">
              <div className="font-bold text-xs">
                {groupGuardianIncident.status === 'ESCALATED_SOS'
                  ? 'GROUP GUARDIAN TIMEOUT: AUTOMATIC GROUP SOS ACTIVE'
                  : 'GROUP CONNECTIVITY LOSS (5/5 OFFLINE) — RECOVERY WINDOW IN PROGRESS'}
              </div>
              <p className="text-[11px] text-slate-700">
                Group: <strong>{groupGuardianIncident.groupId}</strong> • Lead: <strong>{groupGuardianIncident.leadName}</strong> • Last Sync Fix: <strong>{leadLocation.latitude.toFixed(6)}, {leadLocation.longitude.toFixed(6)}</strong>
              </p>
            </div>
          </div>

          {groupGuardianIncident.status === 'MONITORING' && (
            <div className="px-2.5 py-1 bg-white border border-amber-300 rounded font-mono font-bold text-amber-900 text-xs flex items-center gap-1.5 shrink-0">
              <Clock className="w-3.5 h-3.5" />
              <span>RECOVERY: {formatTimer(groupGuardianIncident.remainingSeconds)}</span>
            </div>
          )}
        </div>
      )}

      {/* 4 Summary Operational Statistics (Requirement 22) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
        {/* 1. ACTIVE INCIDENTS */}
        <div className="bg-white border border-slate-300 rounded p-3.5 space-y-1">
          <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-500 block">
            ACTIVE INCIDENTS
          </span>
          <div className="text-2xl font-black text-rose-700 font-mono">
            {shillongAlerts.length}
          </div>
          <span className="text-[10px] text-slate-500 font-medium block">Shillong sector queue</span>
        </div>

        {/* 2. CONNECTIVITY ALERTS */}
        <div className="bg-white border border-slate-300 rounded p-3.5 space-y-1">
          <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-500 block">
            CONNECTIVITY ALERTS
          </span>
          <div className="text-2xl font-black text-amber-700 font-mono">
            {connectivityAlerts.length}
          </div>
          <span className="text-[10px] text-slate-500 block">Mesh & timeout alerts</span>
        </div>

        {/* 3. PANIC ALERTS */}
        <div className="bg-white border border-slate-300 rounded p-3.5 space-y-1">
          <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-500 block">
            PANIC ALERTS
          </span>
          <div className="text-2xl font-black text-rose-700 font-mono">
            {panicAlerts.length}
          </div>
          <span className="text-[10px] text-slate-500 font-medium block">Distress signals</span>
        </div>

        {/* 4. GROUPS AT RISK */}
        <div className="bg-white border border-slate-300 rounded p-3.5 space-y-1">
          <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-500 block">
            GROUPS AT RISK
          </span>
          <div className="text-2xl font-black text-slate-900 font-mono">
            {groupsAtRiskCount}
          </div>
          <span className="text-[10px] text-slate-500 block">NER-1024 monitored</span>
        </div>
      </div>

      {/* Dominant Tactical Radar Map */}
      <div className="bg-white border border-slate-300 rounded overflow-hidden shadow-xs">
        <SafetyMap
          tourists={shillongTourists}
          selectedTouristId={selectedAlert?.touristId || 'T-001'}
          height="h-96 sm:h-[440px]"
        />
      </div>

      {/* PRIORITY INCIDENTS TABLE & OPERATIONAL DISPATCH ROOM (Requirement 22) */}
      <div className="bg-white border border-slate-300 rounded p-4 space-y-3 shadow-xs">
        <div className="flex items-center justify-between border-b border-slate-200 pb-2.5">
          <div className="flex items-center gap-2">
            <ShieldAlert className="w-4 h-4 text-rose-600" />
            <h3 className="font-bold text-sm text-slate-900">PRIORITY INCIDENTS</h3>
          </div>
          <span className="text-xs font-mono font-bold text-rose-800 bg-rose-50 border border-rose-200 px-2 py-0.5 rounded">
            {shillongAlerts.length} Active in Sector
          </span>
        </div>

        {/* Priority Incidents Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-[10px] font-mono uppercase font-bold text-slate-600">
                <th className="py-2 px-3">Time</th>
                <th className="py-2 px-3">Incident</th>
                <th className="py-2 px-3">Group</th>
                <th className="py-2 px-3">Location (Lat, Lon)</th>
                <th className="py-2 px-3">Status</th>
                <th className="py-2 px-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {shillongAlerts.map((al) => {
                const isSelected = selectedAlert?.id === al.id;
                const isPanic = al.type === 'sos' || al.type === 'panic_offline' || al.type === 'group_connectivity_sos' || al.type === 'group_emergency';

                return (
                  <tr
                    key={al.id}
                    onClick={() => setSelectedAlert(al)}
                    className={`hover:bg-slate-50 transition-colors cursor-pointer ${
                      isSelected ? 'bg-rose-50/60 font-medium' : ''
                    }`}
                  >
                    <td className="py-2.5 px-3 font-mono text-slate-600">
                      {new Date(al.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </td>

                    <td className="py-2.5 px-3">
                      <span className={`text-[10px] font-mono font-bold uppercase px-1.5 py-0.2 rounded ${
                        isPanic ? 'bg-rose-100 text-rose-800 border border-rose-200' : 'bg-amber-100 text-amber-800 border border-amber-200'
                      }`}>
                        {isPanic ? 'PANIC' : al.type.replace(/_/g, ' ')}
                      </span>
                    </td>

                    <td className="py-2.5 px-3 font-mono font-bold text-slate-900">
                      {al.groupId || 'NER-1024'}
                    </td>

                    <td className="py-2.5 px-3 font-mono text-[11px] text-slate-800">
                      {al.location.latitude.toFixed(6)}, {al.location.longitude.toFixed(6)}
                    </td>

                    <td className="py-2.5 px-3">
                      <span className="text-[10px] font-mono font-bold uppercase text-slate-700 bg-slate-100 px-1.5 py-0.2 rounded">
                        {al.authorityStatus?.toUpperCase() || 'NEW'}
                      </span>
                    </td>

                    <td className="py-2.5 px-3 text-right">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedAlert(al);
                        }}
                        className="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-300 rounded text-[11px] font-semibold cursor-pointer"
                      >
                        Inspect
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Tactical 4-Stage Operational Response Room */}
        {selectedAlert && (
          <div className="p-3.5 bg-slate-50 border border-slate-200 rounded space-y-2.5 text-xs">
            <div className="flex items-center justify-between border-b border-slate-200 pb-2">
              <span className="font-bold text-slate-900">Operational Response Console: Incident #{selectedAlert.id}</span>
              <span className="font-mono text-[11px] text-slate-500">Status: {selectedAlert.authorityStatus?.toUpperCase() || 'NEW'}</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => handleAcknowledge(selectedAlert.id)}
                disabled={selectedAlert.authorityStatus !== 'new'}
                className={`py-2 px-2 rounded text-xs font-bold transition-colors ${
                  selectedAlert.authorityStatus === 'new'
                    ? 'bg-amber-600 hover:bg-amber-500 text-white cursor-pointer'
                    : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                }`}
              >
                1. ACKNOWLEDGE
              </button>

              <button
                type="button"
                onClick={() => handleMarkResponding(selectedAlert.id)}
                disabled={selectedAlert.authorityStatus !== 'acknowledged'}
                className={`py-2 px-2 rounded text-xs font-bold transition-colors ${
                  selectedAlert.authorityStatus === 'acknowledged'
                    ? 'bg-brand-700 hover:bg-brand-600 text-white cursor-pointer'
                    : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                }`}
              >
                2. DISPATCH UNIT (RESPONDING)
              </button>

              <button
                type="button"
                onClick={() => handleResolveAlert(selectedAlert.id)}
                disabled={selectedAlert.authorityStatus === 'resolved'}
                className={`py-2 px-2 rounded text-xs font-bold transition-colors ${
                  selectedAlert.authorityStatus === 'responding' || selectedAlert.authorityStatus === 'acknowledged'
                    ? 'bg-emerald-700 hover:bg-emerald-600 text-white cursor-pointer'
                    : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                }`}
              >
                3. RESOLVE INCIDENT
              </button>
            </div>

            <input
              type="text"
              value={actionNotes}
              onChange={(e) => setActionNotes(e.target.value)}
              placeholder="Officer log notes (e.g. Unit reached tourist coordinates at Ward Lake)..."
              className="w-full px-3 py-1.5 bg-white border border-slate-300 rounded text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-brand-600"
            />
          </div>
        )}
      </div>
    </div>
  );
};
