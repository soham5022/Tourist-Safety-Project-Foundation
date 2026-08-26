import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { PageHeader } from '../components/common/PageHeader';
import { StatusBadge } from '../components/common/StatusBadge';
import { SafetyMap } from '../components/common/SafetyMap';
import { DemoSimulationBar } from '../components/common/DemoSimulationBar';
import { 
  Users, 
  Radio, 
  MapPin, 
  AlertTriangle, 
  HeartHandshake, 
  PlusCircle, 
  UserPlus, 
  Clock, 
  Navigation,
  Battery,
  AlertCircle
} from 'lucide-react';
import { Link } from 'react-router-dom';
import type { SafetyStatus } from '../types';

export const GroupTripPage: React.FC = () => {
  const { 
    currentGroup, 
    currentTrip, 
    groupMembers, 
    currentTourist,
    groupSafetyEvaluation,
    updateMemberStatus,
    statusChangeNotification,
    clearStatusNotification,
    currentSimulationAction,
    triggerSimulationAction
  } = useApp();

  const [selectedMemberId, setSelectedMemberId] = useState<string>(currentTourist.id);
  const [beaconPinged, setBeaconPinged] = useState(false);

  const handlePingBeacon = () => {
    setBeaconPinged(true);
    setTimeout(() => setBeaconPinged(false), 2500);
  };

  const handleQuickStatusChange = (status: SafetyStatus) => {
    updateMemberStatus(selectedMemberId, status);
  };

  const selectedMember = groupMembers.find(m => m.id === selectedMemberId) || currentTourist;

  return (
    <div className="space-y-6">
      {/* Page Header (Task 14 Requirement) */}
      <PageHeader
        title="Group Safety"
        subtitle={`Group: ${currentGroup.id} • Trip: ${currentTrip.name} • Destination: ${currentGroup.destination} • Real-time relative proximity mesh active.`}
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
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-white border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors shadow-xs"
            >
              <PlusCircle className="w-3.5 h-3.5 text-slate-500" />
              <span>Create Group</span>
            </Link>

            <Link
              to="/group/join"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-white border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors shadow-xs"
            >
              <UserPlus className="w-3.5 h-3.5 text-slate-500" />
              <span>Join Group</span>
            </Link>

            <button
              onClick={handlePingBeacon}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-bold transition-all shadow-xs cursor-pointer ${
                beaconPinged
                  ? 'bg-emerald-600 text-white'
                  : 'bg-brand-600 hover:bg-brand-500 text-white'
              }`}
            >
              <Radio className="w-3.5 h-3.5 animate-pulse" />
              <span>{beaconPinged ? 'Beacon Signal Broadcasted!' : 'Ping Peer Beacon'}</span>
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
            onClick={clearStatusNotification}
            className="text-amber-700 hover:text-amber-900 font-bold px-2 py-0.5"
          >
            ✕
          </button>
        </div>
      )}

      {/* Group Telemetry Metrics Banner */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4">
        <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-subtle flex flex-col justify-between">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
            Group ID
          </span>
          <div className="mt-1 text-2xl font-extrabold font-mono text-brand-600">
            {currentGroup.id}
          </div>
          <span className="text-[10px] text-slate-500 truncate">{currentTrip.name}</span>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-subtle flex flex-col justify-between">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
            Destination
          </span>
          <div className="mt-1 text-base sm:text-lg font-bold text-slate-900 truncate">
            {currentGroup.destination}
          </div>
          <span className="text-[10px] text-slate-500">Meghalaya Corridor</span>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-subtle flex flex-col justify-between">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
            Group Safety Score
          </span>
          <div className="mt-1 flex items-baseline gap-1">
            <span className={`text-2xl font-extrabold ${
              groupSafetyEvaluation.groupScore >= 80 ? 'text-emerald-600' : groupSafetyEvaluation.groupScore >= 50 ? 'text-amber-600' : 'text-rose-600'
            }`}>
              {groupSafetyEvaluation.groupScore}
            </span>
            <span className="text-xs font-semibold text-slate-400">/ 100</span>
          </div>
          <span className="text-[10px] text-slate-500">Average of active members</span>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-subtle flex flex-col justify-between">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
            Group Status
          </span>
          <div className="mt-1">
            <StatusBadge 
              status={groupSafetyEvaluation.groupStatus} 
              size="md" 
              pulse={groupSafetyEvaluation.groupStatus === 'danger'} 
            />
          </div>
          <span className="text-[10px] text-slate-500 mt-1">Mesh Heartbeat Active</span>
        </div>

        <div className="col-span-2 lg:col-span-1 bg-white rounded-xl border border-slate-200 p-4 shadow-subtle flex flex-col justify-between">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
            Group Center
          </span>
          <div className="mt-1 text-xs font-bold text-slate-800 flex items-center gap-1">
            <Navigation className="w-3.5 h-3.5 text-brand-600" />
            <span>25.5788° N, 91.8933° E</span>
          </div>
          <span className="text-[10px] text-slate-500">Shillong 500m Safe Radius</span>
        </div>
      </div>

      {/* TASK 15: PROTOTYPE DEMO CONTROLS (Centerpiece Simulation Control Bar) */}
      <DemoSimulationBar
        currentAction={currentSimulationAction}
        onSelectAction={triggerSimulationAction}
      />

      {/* TASK 14: INTERACTIVE MAP (Visual Centerpiece) */}
      <div className="space-y-2">
        <SafetyMap
          tourists={groupMembers}
          selectedTouristId={selectedMemberId}
          onSelectTourist={setSelectedMemberId}
          height="h-[400px] sm:h-[480px]"
        />
      </div>

      {/* TASK 7: QUICK STATUS SYSTEM (Safe / Need Assistance / Emergency) */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-subtle space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
          <div>
            <h3 className="font-bold text-sm text-slate-900 flex items-center gap-2">
              <HeartHandshake className="w-4 h-4 text-brand-600" />
              <span>Broadcast My Safety Status</span>
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Change your status to immediately alert group peers and local safety dispatchers.
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs">
            <span className="text-slate-500">Active Member:</span>
            <select
              value={selectedMemberId}
              onChange={(e) => setSelectedMemberId(e.target.value)}
              className="px-2.5 py-1 bg-slate-50 border border-slate-200 rounded-lg font-bold text-slate-800 focus:outline-none cursor-pointer"
            >
              {groupMembers.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.name} ({m.id}) {m.isLeader ? '— Leader' : ''}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
          {/* SAFE */}
          <button
            onClick={() => handleQuickStatusChange('safe')}
            className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer flex items-center justify-between ${
              selectedMember.status === 'safe'
                ? 'bg-emerald-50 border-emerald-400 ring-2 ring-emerald-500/20'
                : 'bg-slate-50 hover:bg-emerald-50/50 border-slate-200'
            }`}
          >
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold">
                🟢
              </div>
              <div>
                <h4 className="font-bold text-xs text-emerald-900">SAFE</h4>
                <p className="text-[10px] text-emerald-700">All nominal, on trek</p>
              </div>
            </div>
            {selectedMember.status === 'safe' && (
              <span className="text-[10px] font-bold px-2 py-0.5 bg-emerald-600 text-white rounded">Active</span>
            )}
          </button>

          {/* NEED ASSISTANCE */}
          <button
            onClick={() => handleQuickStatusChange('caution')}
            className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer flex items-center justify-between ${
              selectedMember.status === 'caution'
                ? 'bg-amber-50 border-amber-400 ring-2 ring-amber-500/20'
                : 'bg-slate-50 hover:bg-amber-50/50 border-slate-200'
            }`}
          >
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-amber-100 text-amber-900 flex items-center justify-center font-bold">
                🟡
              </div>
              <div>
                <h4 className="font-bold text-xs text-amber-950">NEED ASSISTANCE</h4>
                <p className="text-[10px] text-amber-800">Tired / Lagging / Minor issue</p>
              </div>
            </div>
            {selectedMember.status === 'caution' && (
              <span className="text-[10px] font-bold px-2 py-0.5 bg-amber-600 text-white rounded">Active</span>
            )}
          </button>

          {/* EMERGENCY */}
          <button
            onClick={() => handleQuickStatusChange('danger')}
            className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer flex items-center justify-between ${
              selectedMember.status === 'danger'
                ? 'bg-rose-50 border-rose-400 ring-2 ring-rose-500/20 animate-pulse'
                : 'bg-slate-50 hover:bg-rose-50/50 border-slate-200'
            }`}
          >
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-rose-100 text-rose-900 flex items-center justify-center font-bold">
                🔴
              </div>
              <div>
                <h4 className="font-bold text-xs text-rose-950">EMERGENCY SOS</h4>
                <p className="text-[10px] text-rose-800">Injury / Lost / Danger</p>
              </div>
            </div>
            {selectedMember.status === 'danger' && (
              <span className="text-[10px] font-bold px-2 py-0.5 bg-rose-600 text-white rounded">Active</span>
            )}
          </button>
        </div>
      </div>

      {/* TASK 14: MEMBER CARDS BELOW THE MAP */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="font-bold text-base text-slate-900 flex items-center gap-2">
            <Users className="w-4 h-4 text-slate-500" />
            <span>Group Members Roster ({groupMembers.length} Travelers)</span>
          </h3>
          <span className="text-xs text-slate-400 font-mono">
            Group Center Safe Radius: 500m
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {groupMembers.map((member) => {
            const isSeparated = (member.distanceFromCenterMeters || 0) > 500 || member.isSeparated;

            return (
              <div
                key={member.id}
                onClick={() => setSelectedMemberId(member.id)}
                className={`bg-white rounded-xl border p-5 shadow-subtle space-y-3 transition-all cursor-pointer hover:shadow-card ${
                  selectedMemberId === member.id ? 'ring-2 ring-brand-500' : ''
                } ${
                  isSeparated
                    ? 'border-amber-400 bg-amber-50/30 ring-1 ring-amber-300'
                    : member.status === 'danger'
                    ? 'border-rose-400 bg-rose-50/40 ring-1 ring-rose-300'
                    : 'border-slate-200'
                }`}
              >
                {/* Member Header */}
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <div className="w-10 h-10 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center font-bold text-slate-700 text-xs">
                      {member.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <h4 className="font-bold text-sm text-slate-900">{member.name}</h4>
                        {member.isLeader && (
                          <span className="text-[9px] font-bold uppercase bg-brand-50 text-brand-700 border border-brand-200 px-1 py-0.2 rounded">
                            Lead
                          </span>
                        )}
                      </div>
                      <span className="text-xs font-mono font-bold text-slate-500">{member.id}</span>
                    </div>
                  </div>

                  <StatusBadge status={member.status} size="sm" pulse={member.status === 'danger'} />
                </div>

                {/* Member Telemetry Grid */}
                <div className="grid grid-cols-2 gap-2 text-xs pt-1">
                  <div className="p-2 bg-slate-50 rounded-lg border border-slate-100">
                    <span className="text-slate-400 text-[10px] uppercase font-semibold block">Safety Score</span>
                    <span className={`font-bold text-sm ${
                      member.safetyScore >= 80 ? 'text-emerald-700' : member.safetyScore >= 50 ? 'text-amber-700' : 'text-rose-700'
                    }`}>
                      {member.safetyScore}/100
                    </span>
                  </div>

                  <div className="p-2 bg-slate-50 rounded-lg border border-slate-100">
                    <span className="text-slate-400 text-[10px] uppercase font-semibold block">Distance to Center</span>
                    <span className={`font-bold text-sm ${isSeparated ? 'text-amber-700' : 'text-slate-800'}`}>
                      {member.distanceFromCenterMeters || 120}m {isSeparated ? '⚠️' : ''}
                    </span>
                  </div>
                </div>

                {/* Separation Warning Banner if far away */}
                {isSeparated && (
                  <div className="p-2 rounded-lg bg-amber-100/80 border border-amber-300 text-amber-900 text-xs flex items-center gap-1.5 font-bold animate-pulse">
                    <AlertTriangle className="w-3.5 h-3.5 text-amber-700 shrink-0" />
                    <span>⚠️ Member is {(member.distanceFromCenterMeters || 1200) > 1000 ? `${((member.distanceFromCenterMeters || 1200) / 1000).toFixed(1)} km` : `${member.distanceFromCenterMeters}m`} from group center</span>
                  </div>
                )}

                {/* Location & Last Update */}
                <div className="space-y-1 text-xs text-slate-500 pt-1 border-t border-slate-100">
                  <div className="flex items-center gap-1.5 truncate">
                    <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    <span className="truncate">{member.lastKnownLocation.placeName}</span>
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-slate-400 pt-0.5">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      <span>Last update: {member.lastUpdateText || 'Just now'}</span>
                    </span>
                    <span className="flex items-center gap-1 font-semibold text-slate-600">
                      <Battery className="w-3 h-3 text-emerald-600" />
                      {member.batteryLevel || 80}%
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
