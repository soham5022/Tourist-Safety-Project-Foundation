import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { StatusBadge } from '../components/common/StatusBadge';
import { SafetyMap } from '../components/common/SafetyMap';
import { OfflineActivityModal } from '../components/common/OfflineActivityModal';
import { NearbyHelpCard } from '../components/common/NearbyHelpCard';
import { 
  ShieldAlert, 
  QrCode, 
  Layers,
  AlertCircle
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import type { NearbyService } from '../types';

export const TouristDashboardPage: React.FC = () => {
  const { 
    currentTourist, 
    currentGroup, 
    groupMembers, 
    isOffline,
    isSyncing,
    offlineStats,
    isSosActive, 
    triggerSOS, 
    dismissSOS,
    statusChangeNotification,
    clearStatusNotification,
    isRealGpsMode
  } = useApp();

  const [modalOpen, setModalOpen] = useState(false);
  const [showSosConfirmModal, setShowSosConfirmModal] = useState(false);
  const [focusedService, setFocusedService] = useState<NearbyService | null>(null);
  const navigate = useNavigate();

  const onlineMembersCount = groupMembers.filter(m => m.networkStatus !== 'offline').length;

  const handleOpenSosDialog = () => {
    if (isSosActive) {
      dismissSOS();
    } else {
      setShowSosConfirmModal(true);
    }
  };

  const handleConfirmEmergency = () => {
    setShowSosConfirmModal(false);
    triggerSOS(`EMERGENCY SOS: Tourist ${currentTourist.name} declared distress.`);
    navigate('/alerts');
  };

  const loc = currentTourist.lastKnownLocation;
  const syncLoc = currentTourist.lastSynchronizedLocation || loc;

  return (
    <div className="space-y-4 max-w-5xl mx-auto pb-8">
      {/* Top Institutional Header Card */}
      <div className="bg-white border border-slate-300 rounded p-4 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="space-y-0.5">
          <div className="flex items-center gap-2">
            <span className="font-extrabold text-base text-slate-900 tracking-tight">ASTRA TOURIST SAFETY</span>
            <span className="text-slate-400">|</span>
            <span className="text-xs font-mono font-semibold text-slate-600">ID: {currentTourist.id}</span>
          </div>
          <p className="text-xs text-slate-500">
            User: <strong>{currentTourist.name}</strong> • Role: <strong>{currentTourist.role || 'MEMBER'}</strong> • Group: <strong>{currentGroup.id}</strong>
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <StatusBadge status={currentTourist.status} pulse={currentTourist.status === 'danger'} />
          
          <Link
            to="/id"
            className="px-2.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-300 rounded text-xs font-semibold flex items-center gap-1 transition-colors"
          >
            <QrCode className="w-3.5 h-3.5" />
            <span>Digital ID</span>
          </Link>

          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="px-2.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-300 rounded text-xs font-semibold flex items-center gap-1 transition-colors cursor-pointer"
          >
            <Layers className="w-3.5 h-3.5 text-slate-600" />
            <span>Offline ({offlineStats.pendingCount})</span>
          </button>
        </div>
      </div>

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

      {/* 4 Core Primary Information Panels */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
        {/* 1. MY SAFETY */}
        <div className="bg-white border border-slate-300 rounded p-3.5 space-y-2 flex flex-col justify-between">
          <div>
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-500 block">
              MY SAFETY
            </span>
            <div className="flex items-baseline gap-1 mt-1">
              <span className="text-2xl font-black text-slate-900 font-mono">
                {currentTourist.safetyScore}
              </span>
              <span className="text-slate-400 font-semibold text-xs">/ 100</span>
              <span className="ml-2">
                <StatusBadge status={currentTourist.status} size="sm" />
              </span>
            </div>
            <div className="text-[11px] text-slate-600 mt-1">
              Status: <strong className="text-slate-900 uppercase font-mono">{currentTourist.status}</strong>
            </div>
          </div>
          <div className="text-[11px] text-slate-600 border-t border-slate-100 pt-1.5">
            Current Zone: <strong className="text-slate-900">{currentTourist.currentZoneName || 'Safe Zone Corridor'}</strong>
          </div>
        </div>

        {/* 2. MY GROUP */}
        <div className="bg-white border border-slate-300 rounded p-3.5 space-y-2 flex flex-col justify-between">
          <div>
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-500 block">
              MY GROUP
            </span>
            <div className="text-lg font-bold font-mono text-slate-900 mt-1">
              {currentGroup.id}
            </div>
            <div className="text-[11px] text-slate-600 mt-0.5">
              Members: <strong>{groupMembers.length}</strong> • Online: <strong className={onlineMembersCount === groupMembers.length ? 'text-emerald-700' : 'text-amber-700'}>{onlineMembersCount}/{groupMembers.length}</strong>
            </div>
          </div>
          <Link
            to="/group"
            className="text-xs text-brand-700 hover:text-brand-900 font-bold flex items-center gap-1 border-t border-slate-100 pt-1.5"
          >
            <span>[VIEW GROUP] →</span>
          </Link>
        </div>

        {/* 3. CURRENT LOCATION */}
        <div className="bg-white border border-slate-300 rounded p-3.5 space-y-1.5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-500">
                {isOffline ? 'LAST SYNCHRONIZED LOCATION' : 'LIVE LOCATION'}
              </span>
              <span className={`text-[9px] font-mono font-bold px-1.5 py-0.2 rounded ${
                isRealGpsMode ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-700'
              }`}>
                {isRealGpsMode ? 'REAL GPS' : '🧪 SIMULATED LOCATION'}
              </span>
            </div>
            <div className="font-mono font-bold text-slate-900 text-[11px] mt-1">
              Lat: {syncLoc.latitude.toFixed(6)}
            </div>
            <div className="font-mono font-bold text-slate-900 text-[11px]">
              Lon: {syncLoc.longitude.toFixed(6)}
            </div>
          </div>
          <div className="text-[10px] text-slate-500 flex items-center justify-between border-t border-slate-100 pt-1 font-mono">
            <span>Accuracy: {loc.accuracyMeters ? `${loc.accuracyMeters} m` : '8 m'}</span>
            <span>{isOffline ? 'Last sync: 4 min ago' : 'Updated: 10s ago'}</span>
          </div>
        </div>

        {/* 4. NETWORK & SYNC */}
        <div className="bg-white border border-slate-300 rounded p-3.5 space-y-1.5 flex flex-col justify-between">
          <div>
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-500 block">
              NETWORK STATE & QUEUE
            </span>
            <div className="font-bold text-xs text-slate-900 mt-1 flex items-center gap-1.5">
              <span className={`w-2 h-2 rounded-full ${isOffline ? 'bg-rose-500' : 'bg-emerald-500'}`} />
              <span>{isOffline ? 'OFFLINE (LOCAL QUEUE)' : isSyncing ? '↻ SYNCING...' : '● ONLINE (CONNECTED)'}</span>
            </div>
            <div className="text-[11px] text-slate-600 mt-0.5">
              Pending Sync: <strong>{offlineStats.pendingCount} events</strong>
            </div>
          </div>
          <div className="text-[10px] text-slate-400 font-mono border-t border-slate-100 pt-1">
            BLE Mesh Active • 10s Heartbeat
          </div>
        </div>
      </div>

      {/* Primary Operational Map Component */}
      <div className="bg-white border border-slate-300 rounded overflow-hidden">
        <SafetyMap
          tourists={groupMembers}
          selectedTouristId={currentTourist.id}
          focusService={focusedService}
          height="h-96 sm:h-[440px]"
        />
      </div>

      {/* NEARBY HELP & ESSENTIAL SERVICES */}
      <NearbyHelpCard
        originLat={loc.latitude}
        originLon={loc.longitude}
        onSelectService={(srv) => {
          setFocusedService(srv);
          window.scrollTo({ top: 300, behavior: 'smooth' });
        }}
      />

      {/* ONE CLEAR EMERGENCY / SOS ACTION (Requirement 8 & 37) */}
      <div className="bg-rose-50 border border-rose-300 rounded p-4 flex flex-col sm:flex-row items-center justify-between gap-3 shadow-xs">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded bg-rose-600 text-white flex items-center justify-center font-bold shrink-0">
            <ShieldAlert className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-bold text-sm text-rose-950">Emergency Incident Assistance</h4>
            <p className="text-xs text-rose-800">
              {isOffline 
                ? 'Device offline: Emergency record stored locally and queued for immediate mesh relay.'
                : 'Creates and routes an emergency incident with current coordinates to the assigned response workflow.'}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleOpenSosDialog}
          className={`px-6 py-2.5 rounded font-bold text-xs transition-colors cursor-pointer shrink-0 ${
            isSosActive
              ? 'bg-slate-900 text-white'
              : 'bg-rose-700 hover:bg-rose-800 text-white shadow-xs'
          }`}
        >
          {isSosActive ? 'CANCEL ACTIVE SOS' : 'EMERGENCY SOS'}
        </button>
      </div>

      {/* Emergency Confirmation Modal */}
      {showSosConfirmModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 animate-in fade-in">
          <div className="bg-white border border-slate-300 rounded-lg p-5 max-w-md w-full shadow-xl space-y-4">
            <div className="flex items-center gap-3 border-b border-slate-200 pb-3">
              <div className="w-10 h-10 rounded bg-rose-600 text-white flex items-center justify-center font-bold">
                <ShieldAlert className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-base text-slate-900">Broadcast Emergency Alert</h3>
                <p className="text-xs text-slate-500">Prototype Response Workflow</p>
              </div>
            </div>

            <p className="text-xs text-slate-700 leading-relaxed">
              Confirm emergency broadcast? Your current coordinates (<strong>{loc.latitude.toFixed(6)}, {loc.longitude.toFixed(6)}</strong>) will be recorded and routed to <strong>Inspector Ananya Singh</strong> (Shillong Sector Post) and regional dispatch.
            </p>

            <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-200">
              <button
                type="button"
                onClick={() => setShowSosConfirmModal(false)}
                className="px-3.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded text-xs font-semibold cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmEmergency}
                className="px-4 py-1.5 bg-rose-700 hover:bg-rose-800 text-white font-bold rounded text-xs cursor-pointer shadow-xs"
              >
                CONFIRM EMERGENCY SOS
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Offline Activity Modal */}
      <OfflineActivityModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
      />
    </div>
  );
};
