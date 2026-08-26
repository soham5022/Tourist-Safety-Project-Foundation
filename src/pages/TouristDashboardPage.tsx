import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { PageHeader } from '../components/common/PageHeader';
import { StatusBadge } from '../components/common/StatusBadge';
import { SafetyScoreCard } from '../components/common/SafetyScoreCard';
import { TouristCard } from '../components/common/TouristCard';
import { SafetyMap } from '../components/common/SafetyMap';
import { OfflineIndicator } from '../components/common/OfflineIndicator';
import { OfflineActivityModal } from '../components/common/OfflineActivityModal';
import { 
  ShieldCheck, 
  Users, 
  MapPin, 
  ShieldAlert, 
  QrCode, 
  PhoneCall, 
  ArrowRight, 
  FileText, 
  AlertCircle, 
  Map as MapIcon,
  Layers,
  RotateCw,
  Wifi,
  WifiOff
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

export const TouristDashboardPage: React.FC = () => {
  const { 
    currentTourist, 
    currentGroup, 
    currentTrip, 
    groupMembers, 
    safetyScoreDetails, 
    groupSafetyEvaluation, 
    isOffline,
    isSyncing,
    offlineStats,
    isSosActive, 
    triggerSOS, 
    dismissSOS,
    statusChangeNotification,
    clearStatusNotification
  } = useApp();

  const [modalOpen, setModalOpen] = useState(false);
  const navigate = useNavigate();

  const handleSosAction = () => {
    if (isSosActive) {
      dismissSOS();
    } else {
      triggerSOS('EMERGENCY SOS: Help requested by Aarav Sharma!');
      navigate('/alerts');
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Welcome & Page Header */}
      <PageHeader
        title={`Welcome, ${currentTourist.name}`}
        subtitle={`Digital ID: ${currentTourist.id} • Trip: ${currentTrip.name} • Group: ${currentGroup.id} • Offline-First Mesh Active.`}
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Tourist Dashboard' },
        ]}
        badge={<StatusBadge status={currentTourist.status} pulse={currentTourist.status === 'danger'} />}
        actions={
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setModalOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-white border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors shadow-xs cursor-pointer"
            >
              <Layers className="w-3.5 h-3.5 text-brand-600" />
              <span>Offline Activity ({offlineStats.pendingCount} Pending)</span>
            </button>

            <Link
              to="/id"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-white border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors shadow-xs"
            >
              <QrCode className="w-3.5 h-3.5 text-slate-500" />
              <span>Digital ID ({currentTourist.id})</span>
            </Link>

            <Link
              to="/group"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-brand-600 hover:bg-brand-500 text-xs font-bold text-white transition-colors shadow-xs"
            >
              <MapIcon className="w-3.5 h-3.5" />
              <span>View Group Map</span>
            </Link>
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

      {/* Primary KPI Status Cards (Task 23 Requirements) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {/* 1. SAFETY SCORE */}
        <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-subtle flex flex-col justify-between">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
            Safety Score
          </span>
          <div className="mt-1 flex items-baseline gap-1">
            <span className="text-3xl font-extrabold text-emerald-600">
              {currentTourist.safetyScore}
            </span>
            <span className="text-xs font-semibold text-slate-400">/ 100</span>
          </div>
          <span className="text-[10px] text-emerald-700 font-medium mt-1">
            {isOffline ? 'Calculated locally on device' : 'Nominal parameters'}
          </span>
        </div>

        {/* 2. GROUP */}
        <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-subtle flex flex-col justify-between">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
            Group Trip
          </span>
          <div className="mt-1 text-2xl font-extrabold font-mono text-slate-900">
            {currentGroup.id}
          </div>
          <span className="text-[10px] text-slate-500 mt-1">{groupMembers.length} Members Active</span>
        </div>

        {/* 3. STATUS */}
        <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-subtle flex flex-col justify-between">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
            Status
          </span>
          <div className="mt-1">
            <StatusBadge status={currentTourist.status} size="md" pulse={currentTourist.status === 'danger'} />
          </div>
          <span className="text-[10px] text-slate-500 mt-1">Safe Corridor Active</span>
        </div>

        {/* 4. NETWORK */}
        <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-subtle flex flex-col justify-between">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
            Network
          </span>
          <div className="mt-1 flex items-center gap-1.5 font-bold text-xs">
            {isOffline ? (
              <span className="flex items-center gap-1 text-rose-600">
                <WifiOff className="w-4 h-4" />
                <span>OFFLINE MODE</span>
              </span>
            ) : isSyncing ? (
              <span className="flex items-center gap-1 text-sky-600">
                <RotateCw className="w-4 h-4 animate-spin" />
                <span>SYNCING...</span>
              </span>
            ) : (
              <span className="flex items-center gap-1 text-emerald-600">
                <Wifi className="w-4 h-4" />
                <span>ONLINE</span>
              </span>
            )}
          </div>
          <span className="text-[10px] text-slate-500 mt-1">
            {isOffline ? 'Peer BLE Mesh Active' : 'Satellite / 4G Relay'}
          </span>
        </div>

        {/* 5. OFFLINE EVENTS QUEUE */}
        <div 
          onClick={() => setModalOpen(true)}
          className="bg-white rounded-xl border border-slate-200 p-4 shadow-subtle flex flex-col justify-between cursor-pointer hover:border-brand-300 transition-colors"
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Offline Events
            </span>
            <Layers className="w-3.5 h-3.5 text-brand-600" />
          </div>
          <div className="mt-1 text-2xl font-extrabold font-mono text-amber-600">
            {offlineStats.pendingCount} <span className="text-xs font-semibold text-slate-400">Pending</span>
          </div>
          <span className="text-[10px] text-slate-500 mt-1">
            {offlineStats.lastSyncedAt ? 'Last synced: Just now' : 'Synced on reconnect'}
          </span>
        </div>
      </div>

      {/* TASK 13: "YOUR SAFETY" & "GROUP STATUS" Primary Panels */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left Card (7 cols): YOUR SAFETY */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-subtle flex flex-col justify-between space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-extrabold text-base text-slate-900">YOUR SAFETY</h3>
                <p className="text-xs text-slate-500">Autonomous peer telemetry & terrain assessment</p>
              </div>
            </div>
            <StatusBadge status={currentTourist.status} size="md" pulse={currentTourist.status === 'danger'} />
          </div>

          {/* Metric Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 space-y-1">
              <span className="text-slate-400 text-[10px] uppercase font-bold tracking-wider block">
                Safety Score
              </span>
              <div className="flex items-baseline gap-1">
                <span className="text-2xl font-extrabold text-emerald-600">
                  {currentTourist.safetyScore}
                </span>
                <span className="text-xs font-semibold text-slate-400">/ 100</span>
              </div>
              <span className="text-[10px] text-emerald-700 font-medium block">Nominal Parameters</span>
            </div>

            <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 space-y-1">
              <span className="text-slate-400 text-[10px] uppercase font-bold tracking-wider block">
                Current Zone
              </span>
              <div className="font-bold text-sm text-slate-800 truncate">
                {currentTourist.currentZoneName || 'Safe Zone Corridor'}
              </div>
              <span className="text-[10px] text-slate-500 block">Low Risk Terrain</span>
            </div>

            <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 space-y-1">
              <span className="text-slate-400 text-[10px] uppercase font-bold tracking-wider block">
                Distance to Center
              </span>
              <div className="text-lg font-extrabold text-slate-900">
                {currentTourist.distanceFromCenterMeters || 120}m
              </div>
              <span className="text-[10px] text-emerald-700 font-medium block">Within 500m Radius</span>
            </div>

            <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 space-y-1">
              <span className="text-slate-400 text-[10px] uppercase font-bold tracking-wider block">
                Network Status
              </span>
              <div className="pt-0.5">
                <OfflineIndicator showToggle={true} compact={true} />
              </div>
              <span className="text-[10px] text-slate-500 block">BLE Peer Mesh</span>
            </div>
          </div>
        </div>

        {/* Right Card (5 cols): GROUP STATUS */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-subtle flex flex-col justify-between space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center font-bold">
                <Users className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-extrabold text-base text-slate-900">GROUP STATUS</h3>
                <p className="text-xs text-slate-500">{currentGroup.id} • {currentTrip.name}</p>
              </div>
            </div>
            <span className="text-xs font-mono font-bold px-2 py-1 bg-slate-100 text-slate-700 rounded-lg">
              Score: {groupSafetyEvaluation.groupScore}%
            </span>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-slate-700">{groupMembers.length} Active Members</span>
              <div className="flex items-center gap-2 text-xs font-bold">
                <span className="text-emerald-600">🟢 {groupSafetyEvaluation.safeCount} Safe</span>
                {groupSafetyEvaluation.cautionCount > 0 && (
                  <span className="text-amber-600">🟡 {groupSafetyEvaluation.cautionCount} Caution</span>
                )}
                {groupSafetyEvaluation.dangerCount > 0 && (
                  <span className="text-rose-600">🔴 {groupSafetyEvaluation.dangerCount} Danger</span>
                )}
              </div>
            </div>

            <Link
              to="/group"
              className="w-full py-2.5 px-4 bg-brand-600 hover:bg-brand-500 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-all shadow-xs cursor-pointer"
            >
              <MapIcon className="w-4 h-4" />
              <span>VIEW GROUP MAP</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>

      {/* Quick Action Matrix */}
      <div className="bg-slate-100/80 rounded-2xl border border-slate-200 p-4 sm:p-5">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
          Quick Tourist Actions
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <Link
            to="/group"
            className="p-3.5 bg-white hover:bg-slate-50 rounded-xl border border-slate-200 hover:border-brand-300 shadow-xs transition-all flex items-center gap-3 group cursor-pointer"
          >
            <div className="w-9 h-9 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center font-bold">
              <Users className="w-5 h-5" />
            </div>
            <div className="flex-1 min-w-0">
              <span className="font-bold text-xs text-slate-900 block group-hover:text-brand-600 transition-colors">
                View Group
              </span>
              <span className="text-[10px] text-slate-500">Map & Radar</span>
            </div>
            <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:translate-x-0.5 transition-transform" />
          </Link>

          <Link
            to="/id"
            className="p-3.5 bg-white hover:bg-slate-50 rounded-xl border border-slate-200 hover:border-brand-300 shadow-xs transition-all flex items-center gap-3 group cursor-pointer"
          >
            <div className="w-9 h-9 rounded-lg bg-brand-50 text-brand-700 flex items-center justify-center font-bold">
              <QrCode className="w-5 h-5" />
            </div>
            <div className="flex-1 min-w-0">
              <span className="font-bold text-xs text-slate-900 block group-hover:text-brand-600 transition-colors">
                Digital ID
              </span>
              <span className="text-[10px] text-slate-500">Pass & QR Code</span>
            </div>
            <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:translate-x-0.5 transition-transform" />
          </Link>

          <Link
            to="/trip"
            className="p-3.5 bg-white hover:bg-slate-50 rounded-xl border border-slate-200 hover:border-brand-300 shadow-xs transition-all flex items-center gap-3 group cursor-pointer"
          >
            <div className="w-9 h-9 rounded-lg bg-sky-50 text-sky-700 flex items-center justify-center font-bold">
              <FileText className="w-5 h-5" />
            </div>
            <div className="flex-1 min-w-0">
              <span className="font-bold text-xs text-slate-900 block group-hover:text-brand-600 transition-colors">
                Trip Details
              </span>
              <span className="text-[10px] text-slate-500">4-Day Itinerary</span>
            </div>
            <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:translate-x-0.5 transition-transform" />
          </Link>

          <button
            type="button"
            onClick={handleSosAction}
            className={`p-3.5 rounded-xl border shadow-xs transition-all flex items-center gap-3 group cursor-pointer text-left ${
              isSosActive
                ? 'bg-rose-600 text-white border-rose-600 animate-pulse'
                : 'bg-rose-50 hover:bg-rose-100 text-rose-800 border-rose-200 hover:border-rose-300'
            }`}
          >
            <div className={`w-9 h-9 rounded-lg flex items-center justify-center font-bold ${
              isSosActive ? 'bg-white/20 text-white' : 'bg-rose-200 text-rose-800'
            }`}>
              <ShieldAlert className="w-5 h-5" />
            </div>
            <div className="flex-1 min-w-0">
              <span className="font-bold text-xs block">
                {isSosActive ? 'Cancel SOS' : 'Emergency SOS'}
              </span>
              <span className={`text-[10px] ${isSosActive ? 'text-rose-100' : 'text-rose-600'}`}>
                {isOffline ? 'Queued Offline' : 'Instant Broadcast'}
              </span>
            </div>
          </button>
        </div>
      </div>

      {/* Safety Score Details & Map Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column (5 cols): Explainable Safety Score Card + Kin Details */}
        <div className="lg:col-span-5 space-y-6">
          <SafetyScoreCard
            score={currentTourist.safetyScore}
            details={safetyScoreDetails}
          />

          {/* Current Location & Emergency Contact Card */}
          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-subtle space-y-3 text-xs">
            <h4 className="font-bold text-slate-900 text-sm flex items-center gap-2">
              <MapPin className="w-4 h-4 text-brand-600" />
              <span>Current Tourist Coordinates & Emergency Kin</span>
            </h4>

            <div className="p-3 bg-slate-50 rounded-lg border border-slate-100 space-y-2">
              <div className="flex justify-between">
                <span className="text-slate-500">Current Fix:</span>
                <span className="font-bold text-slate-800">
                  {currentTourist.lastKnownLocation.placeName}
                </span>
              </div>
              <div className="flex justify-between font-mono">
                <span className="text-slate-500">GPS Coordinates:</span>
                <span className="text-slate-700">
                  {currentTourist.lastKnownLocation.latitude}° N, {currentTourist.lastKnownLocation.longitude}° E
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Distance from Center:</span>
                <span className="font-semibold text-emerald-700">
                  {currentTourist.distanceFromCenterMeters || 120} meters (Safe Zone)
                </span>
              </div>
            </div>

            <div className="p-3 bg-emerald-50/70 rounded-lg border border-emerald-200/70 flex items-center justify-between text-slate-700">
              <span className="flex items-center gap-1.5">
                <PhoneCall className="w-3.5 h-3.5 text-emerald-600" />
                <span>Emergency Contact: {currentTourist.emergencyContact.name} ({currentTourist.emergencyContact.relation})</span>
              </span>
              <span className="font-bold text-slate-900">{currentTourist.emergencyContact.phone}</span>
            </div>
          </div>
        </div>

        {/* Right Column (7 cols): Interactive Leaflet Map Preview & Member Cards */}
        <div className="lg:col-span-7 space-y-6">
          <SafetyMap
            tourists={groupMembers}
            selectedTouristId={currentTourist.id}
            height="h-80 sm:h-96"
          />

          {/* Group Roster Summary */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="font-bold text-sm text-slate-900 flex items-center gap-2">
                <Users className="w-4 h-4 text-slate-500" />
                <span>Group Roster — {currentGroup.name} ({groupMembers.length} Members)</span>
              </h4>
              <Link to="/group" className="text-xs font-semibold text-brand-600 hover:underline">
                Open Group Safety →
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {groupMembers.map((member) => (
                <TouristCard
                  key={member.id}
                  tourist={member}
                  isSelf={member.id === currentTourist.id}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Offline Activity Modal */}
      <OfflineActivityModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </div>
  );
};
