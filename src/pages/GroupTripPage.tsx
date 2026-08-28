import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { PageHeader } from '../components/common/PageHeader';
import { StatusBadge } from '../components/common/StatusBadge';
import { SafetyMap } from '../components/common/SafetyMap';
import { NearbyHelpCard } from '../components/common/NearbyHelpCard';
import { 
  Radio, 
  PlusCircle, 
  UserPlus, 
  AlertCircle
} from 'lucide-react';
import { Link } from 'react-router-dom';
import type { SafetyStatus, NearbyService } from '../types';

export const GroupTripPage: React.FC = () => {
  const { 
    currentGroup, 
    currentTrip, 
    groupMembers, 
    currentTourist,
    groupSafetyEvaluation,
    updateMemberStatus,
    statusChangeNotification,
    clearStatusNotification
  } = useApp();

  const [selectedMemberId, setSelectedMemberId] = useState<string>(currentTourist.id);
  const [focusedService, setFocusedService] = useState<NearbyService | null>(null);
  const [beaconPinged, setBeaconPinged] = useState(false);

  const handlePingBeacon = () => {
    setBeaconPinged(true);
    setTimeout(() => setBeaconPinged(false), 2500);
  };

  const handleQuickStatusChange = (status: SafetyStatus) => {
    updateMemberStatus(selectedMemberId, status);
  };

  const selectedMember = groupMembers.find(m => m.id === selectedMemberId) || currentTourist;
  const onlineCount = groupMembers.filter(m => m.networkStatus !== 'offline').length;
  const memberLoc = selectedMember.lastSynchronizedLocation || selectedMember.lastKnownLocation;

  return (
    <div className="space-y-4 max-w-5xl mx-auto pb-8">
      {/* Page Header */}
      <PageHeader
        title="Group Safety Radar & Roster"
        subtitle={`Group: ${currentGroup.id} • Trip: ${currentTrip.name} • Destination: ${currentGroup.destination}`}
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Group Safety' },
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
            <Link
              to="/group/create"
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded bg-white border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors shadow-xs"
            >
              <PlusCircle className="w-3.5 h-3.5" />
              <span>Create Group</span>
            </Link>

            <Link
              to="/group/join"
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded bg-white border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors shadow-xs"
            >
              <UserPlus className="w-3.5 h-3.5" />
              <span>Join Group</span>
            </Link>

            <button
              type="button"
              onClick={handlePingBeacon}
              className={`inline-flex items-center gap-1 px-3 py-1.5 rounded text-xs font-bold transition-colors cursor-pointer ${
                beaconPinged
                  ? 'bg-emerald-700 text-white'
                  : 'bg-brand-700 hover:bg-brand-600 text-white shadow-xs'
              }`}
            >
              <Radio className="w-3.5 h-3.5" />
              <span>{beaconPinged ? 'Beacon Signal Pinged' : 'Ping Peer Beacon'}</span>
            </button>
          </div>
        }
      />

      {/* Dynamic Status Notification Banner */}
      {statusChangeNotification && (
        <div className="p-3 bg-amber-50 border border-amber-300 rounded text-xs text-amber-900 flex items-center justify-between shadow-xs">
          <div className="flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" />
            <span className="font-semibold">{statusChangeNotification}</span>
          </div>
          <button
            type="button"
            onClick={clearStatusNotification}
            className="text-amber-700 hover:text-amber-900 font-bold px-1 cursor-pointer"
          >
            ✕
          </button>
        </div>
      )}

      {/* 4 Summary Stats Bar */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
        <div className="bg-white border border-slate-300 rounded p-3 space-y-1">
          <span className="text-[10px] font-mono font-bold uppercase text-slate-500 block">TOTAL TRAVELERS</span>
          <div className="text-xl font-bold font-mono text-slate-900">{groupMembers.length} Members</div>
          <span className="text-[10px] text-slate-500">NER-1024 Registry</span>
        </div>

        <div className="bg-white border border-slate-300 rounded p-3 space-y-1">
          <span className="text-[10px] font-mono font-bold uppercase text-slate-500 block">CONNECTION STATE</span>
          <div className="text-xl font-bold font-mono text-emerald-700">{onlineCount} / {groupMembers.length} Online</div>
          <span className="text-[10px] text-slate-500">10s heartbeat</span>
        </div>

        <div className="bg-white border border-slate-300 rounded p-3 space-y-1">
          <span className="text-[10px] font-mono font-bold uppercase text-slate-500 block">SAFE RADIUS PERIMETER</span>
          <div className="text-xl font-bold font-mono text-slate-900">500 meters</div>
          <span className="text-[10px] text-slate-500">Centroid boundary</span>
        </div>

        <div className="bg-white border border-slate-300 rounded p-3 space-y-1">
          <span className="text-[10px] font-mono font-bold uppercase text-slate-500 block">GROUP SAFETY INDEX</span>
          <div className="text-xl font-bold font-mono text-brand-700">{groupSafetyEvaluation.groupScore} / 100</div>
          <span className="text-[10px] text-slate-500">Aggregated index</span>
        </div>
      </div>

      {/* Interactive Group Radar Map */}
      <div className="bg-white border border-slate-300 rounded overflow-hidden shadow-xs">
        <SafetyMap
          tourists={groupMembers}
          selectedTouristId={selectedMemberId}
          onSelectTourist={setSelectedMemberId}
          focusService={focusedService}
          height="h-96 sm:h-[420px]"
        />
      </div>

      {/* Quick Status Control Bar for Selected Member */}
      <div className="bg-white border border-slate-300 rounded p-4 space-y-3 shadow-xs text-xs">
        <div className="flex items-center justify-between border-b border-slate-200 pb-2">
          <span className="font-bold text-slate-900">Update Telemetry Status for: <strong>{selectedMember.name}</strong></span>
          <select
            value={selectedMemberId}
            onChange={(e) => setSelectedMemberId(e.target.value)}
            className="px-2.5 py-1 bg-slate-50 border border-slate-300 rounded text-xs font-semibold text-slate-800 cursor-pointer"
          >
            {groupMembers.map((m) => (
              <option key={m.id} value={m.id}>
                {m.name} ({m.id}) {m.isLeader || m.role === 'GROUP_LEAD' ? '— Leader' : ''}
              </option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          <button
            type="button"
            onClick={() => handleQuickStatusChange('safe')}
            className={`p-2.5 rounded border text-left transition-colors cursor-pointer flex items-center justify-between ${
              selectedMember.status === 'safe'
                ? 'bg-emerald-50 border-emerald-400 font-bold text-emerald-900'
                : 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700'
            }`}
          >
            <span>Safe (Nominal Trail)</span>
            {selectedMember.status === 'safe' && <span className="text-[10px] bg-emerald-600 text-white px-1.5 py-0.2 rounded font-mono">ACTIVE</span>}
          </button>

          <button
            type="button"
            onClick={() => handleQuickStatusChange('caution')}
            className={`p-2.5 rounded border text-left transition-colors cursor-pointer flex items-center justify-between ${
              selectedMember.status === 'caution'
                ? 'bg-amber-50 border-amber-400 font-bold text-amber-900'
                : 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700'
            }`}
          >
            <span>Caution (Lagging / Minor Issue)</span>
            {selectedMember.status === 'caution' && <span className="text-[10px] bg-amber-600 text-white px-1.5 py-0.2 rounded font-mono">ACTIVE</span>}
          </button>

          <button
            type="button"
            onClick={() => handleQuickStatusChange('danger')}
            className={`p-2.5 rounded border text-left transition-colors cursor-pointer flex items-center justify-between ${
              selectedMember.status === 'danger'
                ? 'bg-rose-50 border-rose-400 font-bold text-rose-900'
                : 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700'
            }`}
          >
            <span>Critical Distress (SOS)</span>
            {selectedMember.status === 'danger' && <span className="text-[10px] bg-rose-600 text-white px-1.5 py-0.2 rounded font-mono">ACTIVE</span>}
          </button>
        </div>
      </div>

      {/* GROUP MEMBERS TABLE */}
      <div className="bg-white border border-slate-300 rounded p-4 space-y-3 shadow-xs">
        <div className="flex items-center justify-between border-b border-slate-200 pb-2">
          <h3 className="font-bold text-sm text-slate-900">GROUP MEMBERS TELEMETRY ROSTER</h3>
          <span className="text-xs text-slate-500 font-mono">5 Registered Members</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-[10px] font-mono uppercase font-bold text-slate-600">
                <th className="py-2 px-3">Traveler</th>
                <th className="py-2 px-3">Role</th>
                <th className="py-2 px-3">Network</th>
                <th className="py-2 px-3">Fix (Lat, Lon)</th>
                <th className="py-2 px-3">Center Dist</th>
                <th className="py-2 px-3">Safety</th>
                <th className="py-2 px-3 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {groupMembers.map((m) => {
                const isOnline = m.networkStatus !== 'offline';
                const isLead = m.role === 'GROUP_LEAD' || m.isLeader;
                const isSelected = selectedMemberId === m.id;
                const syncLoc = m.lastSynchronizedLocation || m.lastKnownLocation;

                return (
                  <tr
                    key={m.id}
                    onClick={() => setSelectedMemberId(m.id)}
                    className={`hover:bg-slate-50 transition-colors cursor-pointer ${
                      isSelected ? 'bg-brand-50/50 font-semibold' : ''
                    }`}
                  >
                    <td className="py-2.5 px-3">
                      <div className="font-bold text-slate-900">{m.name}</div>
                      <span className="font-mono text-[10px] text-slate-500">{m.id}</span>
                    </td>

                    <td className="py-2.5 px-3 font-mono text-[10px]">
                      {isLead ? 'GROUP LEAD' : 'MEMBER'}
                    </td>

                    <td className="py-2.5 px-3">
                      <span className={`font-semibold ${isOnline ? 'text-emerald-700' : 'text-rose-700'}`}>
                        {isOnline ? 'ONLINE' : 'OFFLINE'}
                      </span>
                    </td>

                    <td className="py-2.5 px-3 font-mono text-[11px] text-slate-800">
                      {syncLoc.latitude.toFixed(6)}, {syncLoc.longitude.toFixed(6)}
                    </td>

                    <td className="py-2.5 px-3 font-mono">
                      {m.distanceFromCenterMeters || 120}m
                    </td>

                    <td className="py-2.5 px-3 font-mono font-bold">
                      {m.safetyScore}/100
                    </td>

                    <td className="py-2.5 px-3 text-right">
                      <StatusBadge status={m.status} size="sm" />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* NEAREST HELP CARD FOR GROUP / SELECTED MEMBER */}
      <NearbyHelpCard
        originLat={memberLoc.latitude}
        originLon={memberLoc.longitude}
        targetName={selectedMember.name}
        onSelectService={(srv) => {
          setFocusedService(srv);
          window.scrollTo({ top: 280, behavior: 'smooth' });
        }}
      />
    </div>
  );
};
