import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { PageHeader } from '../../components/common/PageHeader';
import { StatusBadge } from '../../components/common/StatusBadge';
import { SafetyMap } from '../../components/common/SafetyMap';
import { DemoSimulationBar } from '../../components/common/DemoSimulationBar';
import { 
  Users, 
  Map as MapIcon, 
  FileText, 
  ShieldAlert, 
  AlertTriangle, 
  AlertCircle 
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

export const GroupLeadDashboardPage: React.FC = () => {
  const { 
    currentGroup, 
    currentTrip, 
    groupMembers, 
    groupSafetyEvaluation, 
    alerts, 
    triggerGroupEmergency, 
    updateMemberStatus, 
    statusChangeNotification, 
    clearStatusNotification, 
    currentSimulationAction, 
    triggerSimulationAction 
  } = useApp();

  const [selectedMemberId, setSelectedMemberId] = useState<string>('T-003');
  const [showEmergencyDialog, setShowEmergencyDialog] = useState(false);
  const [emergencyReason, setEmergencyReason] = useState('');
  const navigate = useNavigate();

  const groupAlerts = alerts.filter(a => a.groupId === currentGroup.id && a.status === 'active');
  const separatedMembers = groupMembers.filter(m => (m.distanceFromCenterMeters || 0) > 500 || m.isSeparated);

  const handleTriggerGroupEmergency = () => {
    triggerGroupEmergency(emergencyReason || 'Group Leader declared emergency for entire traveling batch due to severe trail conditions.');
    setShowEmergencyDialog(false);
    navigate('/alerts');
  };

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <PageHeader
        title="GROUP CONTROL CENTER"
        subtitle={`Leader: Rohan Mehta (GL-001) • Group: ${currentGroup.id} • Trip: ${currentTrip.name} • Destination: ${currentGroup.destination}`}
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Group Lead', href: '/group-lead' },
          { label: 'Control Center' },
        ]}
        badge={
          <StatusBadge 
            status={groupSafetyEvaluation.groupStatus} 
            label={`GROUP: ${groupSafetyEvaluation.statusLabel}`} 
            pulse={groupSafetyEvaluation.groupStatus === 'danger'} 
          />
        }
        actions={
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setShowEmergencyDialog(true)}
              className="px-3.5 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-extrabold transition-all shadow-md shadow-rose-900/30 flex items-center gap-1.5 cursor-pointer animate-pulse"
            >
              <ShieldAlert className="w-4 h-4" />
              <span>GROUP EMERGENCY</span>
            </button>
          </div>
        }
      />

      {/* Dynamic Status Notification Banner */}
      {statusChangeNotification && (
        <div className="p-3.5 bg-amber-50 border border-amber-300 rounded-xl text-xs text-amber-900 flex items-center justify-between shadow-xs animate-in fade-in">
          <div className="flex items-center gap-2.5">
            <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" />
            <span className="font-bold">{statusChangeNotification}</span>
          </div>
          <button
            type="button"
            onClick={clearStatusNotification}
            className="text-amber-700 hover:text-amber-900 font-bold px-2 py-0.5"
          >
            ✕
          </button>
        </div>
      )}

      {/* Member Separation Alert Banner for Group Lead (Task 7 Requirement) */}
      {separatedMembers.length > 0 && (
        <div className="p-4 bg-amber-500/10 border-2 border-amber-500 rounded-2xl flex items-center justify-between gap-4 text-xs animate-pulse shadow-md">
          <div className="flex items-center gap-3">
            <AlertTriangle className="w-6 h-6 text-amber-600 shrink-0" />
            <div>
              <strong className="text-amber-950 text-sm font-extrabold block">
                ⚠️ MEMBER SEPARATION DETECTED
              </strong>
              <span className="text-amber-900 font-medium">
                {separatedMembers.map(m => `${m.name} is ${((m.distanceFromCenterMeters || 1200) / 1000).toFixed(1)} km away from group center (Safe threshold: 500m)`).join(', ')}
              </span>
            </div>
          </div>
          <span className="font-mono font-bold bg-amber-600 text-white px-2.5 py-1 rounded-lg shrink-0">
            ACTION REQUIRED
          </span>
        </div>
      )}

      {/* 4 Summary Metric Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* 1. Group ID & Trip */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-subtle flex flex-col justify-between">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
            Group Batch
          </span>
          <div className="text-3xl font-extrabold font-mono text-brand-600 mt-1">
            {currentGroup.id}
          </div>
          <span className="text-xs text-slate-600 font-medium mt-1 truncate">{currentTrip.name}</span>
        </div>

        {/* 2. Group Members */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-subtle flex flex-col justify-between">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
            Group Roster
          </span>
          <div className="text-3xl font-extrabold font-mono text-slate-900 mt-1">
            {groupMembers.length} <span className="text-sm text-slate-400 font-sans font-semibold">Travelers</span>
          </div>
          <span className="text-xs text-emerald-600 font-bold mt-1">🟢 {groupSafetyEvaluation.safeCount} Safe • 🟡 {groupSafetyEvaluation.cautionCount} Caution</span>
        </div>

        {/* 3. Group Safety Score */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-subtle flex flex-col justify-between">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
            Group Safety Score
          </span>
          <div className="flex items-baseline gap-1 mt-1">
            <span className={`text-3xl font-extrabold ${
              groupSafetyEvaluation.groupScore >= 80 ? 'text-emerald-600' : groupSafetyEvaluation.groupScore >= 60 ? 'text-amber-600' : 'text-rose-600'
            }`}>
              {groupSafetyEvaluation.groupScore}
            </span>
            <span className="text-xs text-slate-400 font-semibold">/ 100</span>
          </div>
          <span className="text-xs text-slate-500 mt-1">Composite peer mesh index</span>
        </div>

        {/* 4. Group Status */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-subtle flex flex-col justify-between">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
            Group Status
          </span>
          <div className="mt-1">
            <StatusBadge status={groupSafetyEvaluation.groupStatus} size="md" pulse={groupSafetyEvaluation.groupStatus === 'danger'} />
          </div>
          <span className="text-xs text-slate-500 mt-1">Shillong Safe Sector Hub</span>
        </div>
      </div>

      {/* Evaluator Simulation Control Center */}
      <DemoSimulationBar
        currentAction={currentSimulationAction}
        onSelectAction={triggerSimulationAction}
      />

      {/* Main Grid: Group Radar (7 cols) + Group Members Roster (5 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column (7 cols): Map */}
        <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-200 p-5 shadow-subtle space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
              <h3 className="font-extrabold text-sm text-slate-900">GROUP MESH RADAR</h3>
            </div>
            <span className="text-xs font-mono text-slate-500">Center: 500m Safe Radius</span>
          </div>

          <SafetyMap
            tourists={groupMembers}
            selectedTouristId={selectedMemberId}
            onSelectTourist={setSelectedMemberId}
            height="h-96"
          />
        </div>

        {/* Right Column (5 cols): Group Members Telemetry Cards */}
        <div className="lg:col-span-5 bg-white rounded-3xl border border-slate-200 p-5 shadow-subtle space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="font-extrabold text-sm text-slate-900 flex items-center gap-2">
              <Users className="w-4 h-4 text-brand-600" />
              <span>GROUP MEMBERS ({groupMembers.length})</span>
            </h3>
            <span className="text-xs font-mono text-slate-400">Leader: Rohan Mehta</span>
          </div>

          <div className="space-y-3">
            {groupMembers.map((member) => {
              const isSeparated = (member.distanceFromCenterMeters || 0) > 500 || member.isSeparated;

              return (
                <div
                  key={member.id}
                  onClick={() => setSelectedMemberId(member.id)}
                  className={`p-3.5 rounded-2xl border transition-all cursor-pointer space-y-2 text-xs ${
                    selectedMemberId === member.id ? 'ring-2 ring-brand-500 bg-brand-50/20' : 'bg-slate-50'
                  } ${
                    isSeparated ? 'border-amber-400 bg-amber-50/40' : 'border-slate-200'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-bold text-slate-900 bg-white border border-slate-200 px-1.5 py-0.5 rounded text-[11px]">
                        {member.id}
                      </span>
                      <span className="font-bold text-slate-900">{member.name}</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="font-mono font-bold text-brand-600">{member.safetyScore}/100</span>
                      <StatusBadge status={member.status} size="sm" pulse={member.status === 'danger'} />
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-[11px] text-slate-600 pt-1 border-t border-slate-200/60">
                    <span>Distance from Group Center:</span>
                    <span className={`font-bold ${isSeparated ? 'text-amber-700' : 'text-slate-800'}`}>
                      {member.distanceFromCenterMeters || 120}m {isSeparated ? '⚠️ (Separated)' : ''}
                    </span>
                  </div>

                  {/* Mark Member Status Controls */}
                  <div className="flex items-center justify-end gap-1.5 pt-1">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        updateMemberStatus(member.id, 'safe');
                      }}
                      className="px-2 py-0.5 rounded bg-white hover:bg-emerald-50 border border-slate-200 text-emerald-700 text-[10px] font-bold"
                    >
                      🟢 Mark Safe
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        updateMemberStatus(member.id, 'caution', 'Guide flagged fatigue');
                      }}
                      className="px-2 py-0.5 rounded bg-white hover:bg-amber-50 border border-slate-200 text-amber-700 text-[10px] font-bold"
                    >
                      🟡 Assist
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Group Lead Quick Actions Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <Link
          to="/group"
          className="p-4 bg-white rounded-2xl border border-slate-200 hover:border-brand-300 shadow-subtle flex items-center gap-3 transition-all"
        >
          <div className="w-10 h-10 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center font-bold">
            <MapIcon className="w-5 h-5" />
          </div>
          <div>
            <span className="font-bold text-xs text-slate-900 block">Full Group Map</span>
            <span className="text-[10px] text-slate-500">Radar & Beacons</span>
          </div>
        </Link>

        <Link
          to="/trip"
          className="p-4 bg-white rounded-2xl border border-slate-200 hover:border-brand-300 shadow-subtle flex items-center gap-3 transition-all"
        >
          <div className="w-10 h-10 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center font-bold">
            <FileText className="w-5 h-5" />
          </div>
          <div>
            <span className="font-bold text-xs text-slate-900 block">Trip Itinerary</span>
            <span className="text-[10px] text-slate-500">4-Day Trail Plan</span>
          </div>
        </Link>

        <Link
          to="/alerts"
          className="p-4 bg-white rounded-2xl border border-slate-200 hover:border-brand-300 shadow-subtle flex items-center gap-3 transition-all"
        >
          <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold">
            <AlertTriangle className="w-5 h-5" />
          </div>
          <div>
            <span className="font-bold text-xs text-slate-900 block">Group Alerts ({groupAlerts.length})</span>
            <span className="text-[10px] text-slate-500">Active Queue</span>
          </div>
        </Link>

        <button
          type="button"
          onClick={() => setShowEmergencyDialog(true)}
          className="p-4 bg-rose-50 hover:bg-rose-100 rounded-2xl border border-rose-200 flex items-center gap-3 transition-all text-left cursor-pointer"
        >
          <div className="w-10 h-10 rounded-xl bg-rose-600 text-white flex items-center justify-center font-bold">
            <ShieldAlert className="w-5 h-5" />
          </div>
          <div>
            <span className="font-bold text-xs text-rose-950 block">Group Emergency</span>
            <span className="text-[10px] text-rose-700">Dispatch Police</span>
          </div>
        </button>
      </div>

      {/* Group Emergency Broadcast Confirmation Modal */}
      {showEmergencyDialog && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-xs animate-in fade-in">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 max-w-md w-full shadow-2xl text-white space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-rose-600 text-white flex items-center justify-center font-bold">
                <ShieldAlert className="w-7 h-7 animate-pulse" />
              </div>
              <div>
                <h3 className="font-extrabold text-base text-white">Broadcast Group Emergency</h3>
                <p className="text-xs text-slate-400">Directly alerts Shillong Area Police & SDRF</p>
              </div>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">
              This will trigger an immediate emergency incident for <strong>Group {currentGroup.id}</strong> ({groupMembers.length} travelers) with all current coordinates dispatched to Inspector Ananya Singh (Shillong Sector).
            </p>

            <div className="space-y-1">
              <label className="text-[11px] font-bold text-slate-400 block">Emergency Reason / Note</label>
              <input
                type="text"
                value={emergencyReason}
                onChange={(e) => setEmergencyReason(e.target.value)}
                placeholder="e.g. Flash flood warning, member injured on trail, guide escort required..."
                className="w-full px-3.5 py-2 bg-slate-800 border border-slate-700 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-hidden focus:border-rose-500"
              />
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowEmergencyDialog(false)}
                className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold rounded-xl text-xs"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleTriggerGroupEmergency}
                className="px-4 py-2 bg-rose-600 hover:bg-rose-500 text-white font-extrabold rounded-xl text-xs shadow-md shadow-rose-950"
              >
                DISPATCH GROUP EMERGENCY
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
