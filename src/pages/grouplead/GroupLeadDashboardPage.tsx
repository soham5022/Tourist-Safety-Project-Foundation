import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { StatusBadge } from '../../components/common/StatusBadge';
import { SafetyMap } from '../../components/common/SafetyMap';
import { NearbyHelpCard } from '../../components/common/NearbyHelpCard';
import { 
  Users, 
  ShieldAlert, 
  AlertTriangle, 
  AlertCircle,
  Clock,
  Radio,
  History,
  QrCode,
  Search,
  Copy
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import type { Tourist, NearbyService } from '../../types';

export const GroupLeadDashboardPage: React.FC = () => {
  const { 
    currentGroup, 
    currentTrip, 
    groupMembers, 
    groupSafetyEvaluation, 
    triggerGroupEmergency, 
    statusChangeNotification, 
    clearStatusNotification, 
    groupGuardianIncident
  } = useApp();

  const [selectedMemberId, setSelectedMemberId] = useState<string>('T-001');
  const [showEmergencyDialog, setShowEmergencyDialog] = useState(false);
  const [showHistoryModal, setShowHistoryModal] = useState(false);
  const [showDigitalIdModal, setShowDigitalIdModal] = useState<Tourist | null>(null);
  const [historyTargetTourist, setHistoryTargetTourist] = useState<Tourist | null>(null);
  const [focusedService, setFocusedService] = useState<NearbyService | null>(null);
  const [emergencyReason, setEmergencyReason] = useState('');
  const [idSearchTerm, setIdSearchTerm] = useState('');
  const [copied, setCopied] = useState(false);
  const navigate = useNavigate();

  // Group restriction: only members belonging to this group
  const authorizedMembers = groupMembers.filter(m => m.tripId === currentGroup.id || currentGroup.memberIds.includes(m.id));

  const separatedMembers = authorizedMembers.filter(m => (m.distanceFromCenterMeters || 0) > 500 || m.isSeparated);
  const onlineCount = authorizedMembers.filter(m => m.networkStatus !== 'offline').length;
  const offlineCount = authorizedMembers.length - onlineCount;

  const leadMember = authorizedMembers.find(m => m.id === currentGroup.leaderId || m.role === 'GROUP_LEAD') || authorizedMembers[0];
  const leadLocation = leadMember.lastSynchronizedLocation || leadMember.lastKnownLocation;

  const selectedMember = authorizedMembers.find(m => m.id === selectedMemberId) || leadMember;
  const memberLoc = selectedMember.lastSynchronizedLocation || selectedMember.lastKnownLocation;

  const filteredForIdSection = authorizedMembers.filter(m => 
    m.name.toLowerCase().includes(idSearchTerm.toLowerCase()) ||
    m.id.toLowerCase().includes(idSearchTerm.toLowerCase())
  );

  const activeIdsCount = authorizedMembers.filter(m => {
    const validUntilDate = m.validUntil ? new Date(m.validUntil) : new Date('2026-08-30');
    return validUntilDate >= new Date('2026-08-26');
  }).length;

  const handleTriggerGroupEmergency = () => {
    triggerGroupEmergency(emergencyReason || 'Group Leader declared emergency for entire traveling batch due to trail conditions.');
    setShowEmergencyDialog(false);
    navigate('/alerts');
  };

  const handleOpenHistory = (t: Tourist) => {
    setHistoryTargetTourist(t);
    setShowHistoryModal(true);
  };

  const handleOpenDigitalId = (t: Tourist) => {
    setShowDigitalIdModal(t);
  };

  const handleCopyHash = (hash?: string) => {
    if (hash) {
      navigator.clipboard.writeText(hash);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const formatTimer = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="space-y-4 max-w-6xl mx-auto pb-8">
      {/* Top Header Card */}
      <div className="bg-white border border-slate-300 rounded p-4 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="space-y-0.5">
          <div className="flex items-center gap-2">
            <h1 className="font-extrabold text-base text-slate-900 tracking-tight">GROUP CONTROL</h1>
            <span className="text-slate-400">|</span>
            <span className="text-xs font-mono font-bold text-slate-700">{currentGroup.id}</span>
            <span className="text-slate-400">•</span>
            <span className="text-xs text-slate-600 font-medium">{currentTrip.name}</span>
          </div>
          <p className="text-xs text-slate-500">
            Group Lead: <strong>{leadMember.name}</strong> • Destination: <strong>{currentGroup.destination}</strong> • Mesh Status: <strong className={offlineCount > 0 ? 'text-amber-700' : 'text-emerald-700'}>{onlineCount}/{authorizedMembers.length} Online</strong>
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <StatusBadge 
            status={groupSafetyEvaluation.groupStatus} 
            label={`GROUP: ${groupSafetyEvaluation.statusLabel}`} 
            pulse={groupSafetyEvaluation.groupStatus === 'danger'} 
          />

          <button
            type="button"
            onClick={() => setShowEmergencyDialog(true)}
            className="px-3 py-1.5 rounded bg-rose-700 hover:bg-rose-800 text-white text-xs font-bold transition-colors shadow-xs flex items-center gap-1.5 cursor-pointer"
          >
            <ShieldAlert className="w-3.5 h-3.5" />
            <span>GROUP EMERGENCY</span>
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

      {/* GROUP GUARDIAN TIMEOUT / BLACKOUT WARNING IF ACTIVE */}
      {groupGuardianIncident && (
        <div className={`p-3.5 rounded border text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs ${
          groupGuardianIncident.status === 'ESCALATED_SOS'
            ? 'bg-rose-50 border-rose-400 text-rose-950'
            : 'bg-amber-50 border-amber-400 text-amber-950'
        }`}>
          <div className="flex items-center gap-2.5">
            <Radio className="w-5 h-5 text-rose-600 shrink-0 animate-pulse" />
            <div>
              <div className="font-bold text-xs">
                {groupGuardianIncident.status === 'ESCALATED_SOS'
                  ? 'AUTOMATIC GROUP SOS DISPATCHED (10-MINUTE RECOVERY WINDOW EXPIRED)'
                  : 'GROUP-WIDE CONNECTIVITY LOSS (5/5 OFFLINE) — RECOVERY WINDOW ACTIVE'}
              </div>
              <p className="text-[11px] text-slate-700 mt-0.5">
                Lead Last Known Fix: <strong>{leadLocation.latitude.toFixed(6)}, {leadLocation.longitude.toFixed(6)}</strong> • Nearest Help Post: <strong>{groupGuardianIncident.nearestResponseCenter?.name}</strong>
              </p>
            </div>
          </div>

          {groupGuardianIncident.status === 'MONITORING' && (
            <div className="px-2.5 py-1 bg-white border border-amber-300 rounded font-mono font-bold text-amber-900 text-xs flex items-center gap-1.5 shrink-0">
              <Clock className="w-3.5 h-3.5" />
              <span>REMAINING: {formatTimer(groupGuardianIncident.remainingSeconds)}</span>
            </div>
          )}
        </div>
      )}

      {/* Separation Warning Banner */}
      {separatedMembers.length > 0 && (
        <div className="p-3 bg-amber-50 border border-amber-400 rounded text-xs flex items-center justify-between gap-2 shadow-xs">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0" />
            <span className="text-amber-950 font-semibold">
              Member Separation Alert: {separatedMembers.map(m => `${m.name} (${m.distanceFromCenterMeters}m from center)`).join(', ')}
            </span>
          </div>
          <span className="text-[10px] font-bold text-amber-800 bg-amber-200/80 px-2 py-0.5 rounded">
            Check Member Status
          </span>
        </div>
      )}

      {/* Main Grid: Large Map (Top) & Members Table (Bottom) */}
      <div className="space-y-4">
        {/* Large Group Map */}
        <div className="bg-white border border-slate-300 rounded overflow-hidden shadow-xs">
          <SafetyMap
            tourists={authorizedMembers}
            selectedTouristId={selectedMemberId}
            onSelectTourist={setSelectedMemberId}
            focusService={focusedService}
            height="h-96 sm:h-[440px]"
          />
        </div>

        {/* GROUP MEMBERS OPERATIONAL TABLE */}
        <div className="bg-white border border-slate-300 rounded p-4 space-y-3 shadow-xs">
          <div className="flex items-center justify-between border-b border-slate-200 pb-2.5">
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-slate-700" />
              <h3 className="font-bold text-sm text-slate-900">GROUP MEMBERS ROSTER ({authorizedMembers.length} TRAVELERS)</h3>
            </div>
            <span className="text-xs text-slate-500 font-mono">
              Group Centroid Threshold: 500m Safe Radius
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-[10px] font-mono uppercase font-bold text-slate-600">
                  <th className="py-2 px-3">Member ID & Name</th>
                  <th className="py-2 px-3">Role</th>
                  <th className="py-2 px-3">Network Status</th>
                  <th className="py-2 px-3">Coordinates (Lat, Lon)</th>
                  <th className="py-2 px-3">From Center</th>
                  <th className="py-2 px-3">Safety Score</th>
                  <th className="py-2 px-3 text-right">Actions & ID</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {authorizedMembers.map((member) => {
                  const isLead = member.role === 'GROUP_LEAD' || member.isLeader;
                  const isOnline = member.networkStatus !== 'offline';
                  const isSeparated = (member.distanceFromCenterMeters || 0) > 500 || member.isSeparated;
                  const isSelected = selectedMemberId === member.id;
                  const syncLoc = member.lastSynchronizedLocation || member.lastKnownLocation;

                  return (
                    <tr
                      key={member.id}
                      onClick={() => setSelectedMemberId(member.id)}
                      className={`hover:bg-slate-50 transition-colors cursor-pointer ${
                        isSelected ? 'bg-brand-50/50 font-medium' : ''
                      }`}
                    >
                      <td className="py-2.5 px-3">
                        <div className="font-bold text-slate-900">{member.name}</div>
                        <span className="font-mono text-[10px] text-slate-500">{member.id}</span>
                      </td>

                      <td className="py-2.5 px-3">
                        <span className={`text-[10px] font-bold uppercase px-1.5 py-0.2 rounded font-mono ${
                          isLead ? 'bg-amber-100 text-amber-900 border border-amber-200' : 'bg-slate-100 text-slate-700'
                        }`}>
                          {isLead ? 'GROUP LEAD' : 'MEMBER'}
                        </span>
                      </td>

                      <td className="py-2.5 px-3">
                        <div className="flex items-center gap-1.5">
                          <span className={`w-2 h-2 rounded-full ${isOnline ? 'bg-emerald-500' : 'bg-rose-500'}`} />
                          <span className={`font-semibold ${isOnline ? 'text-emerald-700' : 'text-rose-700'}`}>
                            {isOnline ? 'ONLINE' : 'OFFLINE'}
                          </span>
                        </div>
                      </td>

                      <td className="py-2.5 px-3 font-mono text-[11px] text-slate-800">
                        {syncLoc.latitude.toFixed(6)}, {syncLoc.longitude.toFixed(6)}
                      </td>

                      <td className="py-2.5 px-3">
                        <span className={`font-semibold ${isSeparated ? 'text-amber-700 font-bold' : 'text-slate-700'}`}>
                          {member.distanceFromCenterMeters || 120}m {isSeparated ? '⚠️' : ''}
                        </span>
                      </td>

                      <td className="py-2.5 px-3">
                        <span className={`font-mono font-bold ${
                          member.safetyScore >= 80 ? 'text-emerald-700' : member.safetyScore >= 50 ? 'text-amber-700' : 'text-rose-700'
                        }`}>
                          {member.safetyScore} / 100
                        </span>
                      </td>

                      <td className="py-2.5 px-3 text-right space-x-1.5">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleOpenDigitalId(member);
                          }}
                          className="px-2 py-1 bg-slate-900 hover:bg-slate-800 text-white rounded text-[11px] font-semibold inline-flex items-center gap-1 cursor-pointer"
                        >
                          <QrCode className="w-3 h-3" />
                          <span>View ID</span>
                        </button>

                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleOpenHistory(member);
                          }}
                          className="px-2 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-300 rounded text-[11px] font-semibold inline-flex items-center gap-1 cursor-pointer"
                        >
                          <History className="w-3 h-3 text-slate-500" />
                          <span>History</span>
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* GROUP DIGITAL IDs SECTION (Requirement 1, 5, 13) */}
        <div className="bg-white border border-slate-300 rounded p-4 space-y-3 shadow-xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200 pb-2.5">
            <div className="flex items-center gap-2">
              <QrCode className="w-4 h-4 text-slate-700" />
              <div>
                <h3 className="font-bold text-sm text-slate-900">GROUP DIGITAL IDs</h3>
                <p className="text-[11px] text-slate-500 font-mono">
                  Group {currentGroup.id} • {authorizedMembers.length} Registered Members • {activeIdsCount}/{authorizedMembers.length} Active IDs
                </p>
              </div>
            </div>

            <div className="relative max-w-xs w-full">
              <input
                type="text"
                value={idSearchTerm}
                onChange={(e) => setIdSearchTerm(e.target.value)}
                placeholder="Search group members..."
                className="w-full pl-7 pr-3 py-1 bg-slate-50 border border-slate-300 rounded text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-brand-600"
              />
              <Search className="w-3 h-3 text-slate-400 absolute left-2 top-2" />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-[10px] font-mono uppercase font-bold text-slate-600">
                  <th className="py-2 px-3">Member</th>
                  <th className="py-2 px-3">Role</th>
                  <th className="py-2 px-3">Tourist ID</th>
                  <th className="py-2 px-3">Digital ID</th>
                  <th className="py-2 px-3 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredForIdSection.map((m) => {
                  const isLead = m.role === 'GROUP_LEAD' || m.isLeader;
                  return (
                    <tr key={m.id} className="hover:bg-slate-50 transition-colors">
                      <td className="py-2 px-3 font-bold text-slate-900">
                        {m.name}
                      </td>
                      <td className="py-2 px-3 font-mono text-[10px]">
                        {isLead ? 'Lead' : 'Member'}
                      </td>
                      <td className="py-2 px-3 font-mono font-bold text-brand-700">
                        {m.id}
                      </td>
                      <td className="py-2 px-3">
                        <button
                          type="button"
                          onClick={() => handleOpenDigitalId(m)}
                          className="text-xs text-brand-700 hover:text-brand-900 font-bold underline cursor-pointer"
                        >
                          View ID
                        </button>
                      </td>
                      <td className="py-2 px-3 text-right">
                        <span className="text-[10px] font-mono font-bold uppercase px-1.5 py-0.2 rounded bg-emerald-100 text-emerald-800 border border-emerald-200">
                          Active
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* NEAREST HELP CARD CALCULATED FOR SELECTED MEMBER */}
        <NearbyHelpCard
          originLat={memberLoc.latitude}
          originLon={memberLoc.longitude}
          targetName={selectedMember.name}
          onSelectService={(srv) => {
            setFocusedService(srv);
            window.scrollTo({ top: 120, behavior: 'smooth' });
          }}
        />
      </div>

      {/* Digital ID Modal (Requirements 2 & 3) */}
      {showDigitalIdModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 animate-in fade-in">
          <div className="bg-white border border-slate-300 rounded-lg max-w-md w-full shadow-2xl overflow-hidden space-y-0 text-xs">
            {/* Header */}
            <div className="bg-slate-900 text-white p-4 flex items-center justify-between border-b border-slate-800">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded bg-brand-700 flex items-center justify-center font-bold text-white text-xs">
                  A
                </div>
                <div>
                  <h3 className="font-bold text-sm text-white">ASTRA</h3>
                  <p className="text-[10px] text-slate-400 font-mono">DIGITAL TOURIST ID</p>
                </div>
              </div>
              <span className="text-[9px] font-mono font-bold px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-800">
                ACTIVE
              </span>
            </div>

            {/* Details */}
            <div className="p-4 space-y-2.5">
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <span className="text-[10px] font-mono font-bold uppercase text-slate-500 block">Tourist Name</span>
                  <span className="text-sm font-bold text-slate-900 block">{showDigitalIdModal.name}</span>
                </div>
                <div>
                  <span className="text-[10px] font-mono font-bold uppercase text-slate-500 block">Tourist ID</span>
                  <span className="text-sm font-mono font-bold text-brand-700 block">{showDigitalIdModal.id}</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 pt-1.5 border-t border-slate-200">
                <div>
                  <span className="text-[10px] font-mono font-bold uppercase text-slate-500 block">Group ID</span>
                  <span className="text-xs font-bold text-slate-800 block">{currentGroup.id}</span>
                </div>
                <div>
                  <span className="text-[10px] font-mono font-bold uppercase text-slate-500 block">Role</span>
                  <span className="text-xs font-semibold text-slate-800 block">
                    {showDigitalIdModal.role === 'GROUP_LEAD' || showDigitalIdModal.isLeader ? 'Group Lead' : 'Member'}
                  </span>
                </div>
              </div>

              <div className="pt-1.5 border-t border-slate-200">
                <span className="text-[10px] font-mono font-bold uppercase text-slate-500 block">Trip</span>
                <span className="text-xs font-medium text-slate-800 block">{currentTrip.name}</span>
              </div>

              <div className="grid grid-cols-2 gap-2 pt-1.5 border-t border-slate-200">
                <div>
                  <span className="text-[10px] font-mono font-bold uppercase text-slate-500 block">Valid From</span>
                  <span className="text-xs font-mono text-slate-800 block">{currentTrip.startDate || '26/08/2026'}</span>
                </div>
                <div>
                  <span className="text-[10px] font-mono font-bold uppercase text-slate-500 block">Valid Until</span>
                  <span className="text-xs font-mono text-slate-800 block">{showDigitalIdModal.validUntil || currentTrip.endDate || '30/08/2026'}</span>
                </div>
              </div>

              <div className="pt-1.5 border-t border-slate-200">
                <span className="text-[10px] font-mono font-bold uppercase text-slate-500 block">Emergency Contact</span>
                <span className="text-xs font-mono font-bold text-slate-800 block">
                  {typeof showDigitalIdModal.emergencyContact === 'string'
                    ? showDigitalIdModal.emergencyContact
                    : showDigitalIdModal.emergencyContact
                    ? `${showDigitalIdModal.emergencyContact.name} (${showDigitalIdModal.emergencyContact.phone})`
                    : '+91 98111 22334'}
                </span>
              </div>

              <div className="pt-1.5 border-t border-slate-200 flex items-center justify-between text-[11px] text-slate-600">
                <span>Location Status: <strong>{showDigitalIdModal.networkStatus !== 'offline' ? 'ONLINE' : 'OFFLINE'}</strong></span>
                <span className="font-mono text-[10px]">Updated: 10 seconds ago</span>
              </div>

              {/* QR & Hash */}
              <div className="pt-2 border-t border-slate-200 flex items-center gap-2.5">
                <div className="w-16 h-16 bg-white border border-slate-300 rounded p-1 flex items-center justify-center shrink-0">
                  <QrCode className="w-full h-full text-slate-900" />
                </div>
                <div className="space-y-0.5 overflow-hidden">
                  <div className="flex items-center justify-between">
                    <span className="text-[9px] font-mono text-slate-500">DID Hash</span>
                    <button
                      type="button"
                      onClick={() => handleCopyHash(showDigitalIdModal.digitalIdHash)}
                      className="text-[9px] text-brand-700 font-bold flex items-center gap-0.5"
                    >
                      <Copy className="w-2.5 h-2.5" />
                      <span>{copied ? 'Copied' : 'Copy'}</span>
                    </button>
                  </div>
                  <div className="p-1 bg-slate-50 border border-slate-200 rounded font-mono text-[9px] text-slate-600 truncate">
                    {showDigitalIdModal.digitalIdHash || '0x4f8e21a7bc9033d4e82b7c61f09823ae567b1290'}
                  </div>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="bg-slate-50 p-2.5 border-t border-slate-200 flex justify-end">
              <button
                type="button"
                onClick={() => setShowDigitalIdModal(null)}
                className="px-3.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded text-xs font-semibold cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Location History Modal */}
      {showHistoryModal && historyTargetTourist && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 animate-in fade-in">
          <div className="bg-white border border-slate-300 rounded-lg p-5 max-w-lg w-full shadow-xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded bg-brand-700 text-white flex items-center justify-center font-bold">
                  <History className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-bold text-sm text-slate-900">
                    Location Heartbeat History: {historyTargetTourist.name}
                  </h3>
                  <p className="text-[11px] text-slate-500 font-mono">
                    ID: {historyTargetTourist.id} • Role: {historyTargetTourist.role || 'MEMBER'}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowHistoryModal(false)}
                className="text-slate-400 hover:text-slate-700 font-bold text-sm cursor-pointer"
              >
                ✕
              </button>
            </div>

            <p className="text-xs text-slate-600">
              10-second location telemetry records recorded on device and synchronized with safety registry:
            </p>

            <div className="space-y-1.5 max-h-64 overflow-y-auto pr-1">
              {(historyTargetTourist.locationHistory || []).length === 0 ? (
                <div className="p-3 bg-slate-50 border border-slate-200 rounded text-xs text-slate-500 text-center font-mono">
                  Live coordinates active at {historyTargetTourist.lastKnownLocation.latitude.toFixed(6)}, {historyTargetTourist.lastKnownLocation.longitude.toFixed(6)}
                </div>
              ) : (
                historyTargetTourist.locationHistory?.map((rec) => (
                  <div
                    key={rec.eventId}
                    className="p-2.5 bg-slate-50 border border-slate-200 rounded text-xs space-y-1"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono font-bold text-[10px] text-brand-700">{rec.eventId}</span>
                      <span className={`px-1.5 py-0.2 rounded text-[9px] font-mono font-bold ${
                        rec.networkStatus === 'ONLINE' ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
                      }`}>
                        {rec.networkStatus}
                      </span>
                    </div>

                    <div className="flex items-center justify-between text-slate-800 font-mono text-[11px]">
                      <span>{rec.latitude.toFixed(6)}, {rec.longitude.toFixed(6)}</span>
                      <span className="text-[10px] text-slate-500">{new Date(rec.timestamp).toLocaleTimeString()}</span>
                    </div>

                    <div className="flex items-center justify-between text-[10px] text-slate-500 border-t border-slate-200/60 pt-0.5">
                      <span>Accuracy: {rec.accuracy}m</span>
                      <span>Source: {rec.source}</span>
                    </div>
                  </div>
                ))
              )}
            </div>

            <button
              type="button"
              onClick={() => setShowHistoryModal(false)}
              className="w-full py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded text-xs transition-colors cursor-pointer"
            >
              Close History View
            </button>
          </div>
        </div>
      )}

      {/* Group Emergency Confirmation Modal */}
      {showEmergencyDialog && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 animate-in fade-in">
          <div className="bg-white border border-slate-300 rounded-lg p-5 max-w-md w-full shadow-xl space-y-4">
            <div className="flex items-center gap-3 border-b border-slate-200 pb-3">
              <div className="w-10 h-10 rounded bg-rose-600 text-white flex items-center justify-center font-bold">
                <ShieldAlert className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-base text-slate-900">Broadcast Group Emergency</h3>
                <p className="text-xs text-slate-500">Alerts Shillong Sector Police Post</p>
              </div>
            </div>

            <p className="text-xs text-slate-700 leading-relaxed">
              This will declare a group-wide emergency for <strong>Group {currentGroup.id}</strong> ({authorizedMembers.length} travelers) and dispatch current location telemetry to <strong>Inspector Ananya Singh</strong> (Shillong Sector).
            </p>

            <div className="space-y-1">
              <label className="text-[11px] font-bold text-slate-700 block">Emergency Reason / Dispatch Note</label>
              <input
                type="text"
                value={emergencyReason}
                onChange={(e) => setEmergencyReason(e.target.value)}
                placeholder="e.g. Flash flood warning, member injured on trail..."
                className="w-full px-3 py-1.5 bg-slate-50 border border-slate-300 rounded text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-rose-600"
              />
            </div>

            <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-200">
              <button
                type="button"
                onClick={() => setShowEmergencyDialog(false)}
                className="px-3.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded text-xs cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleTriggerGroupEmergency}
                className="px-4 py-1.5 bg-rose-700 hover:bg-rose-800 text-white font-bold rounded text-xs shadow-xs cursor-pointer"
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
