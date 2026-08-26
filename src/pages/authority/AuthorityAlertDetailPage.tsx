import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { authorityService } from '../../services/authorityService';
import { useApp } from '../../context/AppContext';
import { SafetyMap } from '../../components/common/SafetyMap';
import { StatusBadge } from '../../components/common/StatusBadge';
import { 
  ShieldAlert, 
  ArrowLeft, 
  MapPin, 
  PhoneCall, 
  User, 
  Layers
} from 'lucide-react';
import type { AuthorityAlertStatus } from '../../types';

export const AuthorityAlertDetailPage: React.FC = () => {
  const { alertId } = useParams<{ alertId: string }>();
  const { tourists } = useApp();
  const [showContactModal, setShowContactModal] = useState(false);
  const [actionNotes, setActionNotes] = useState('');
  const [, setRefreshKey] = useState(0);

  const alert = authorityService.getAlertById(alertId || 'ALT-SOS-099') || authorityService.getAlerts()[0];
  const tourist = tourists.find(t => t.id === alert.touristId) || tourists[2]; // Kabir Shah default

  const currentStatus: AuthorityAlertStatus = alert.authorityStatus || 'new';

  const handleAcknowledge = () => {
    authorityService.acknowledgeAlert(alert.id);
    setRefreshKey(prev => prev + 1);
  };

  const handleMarkResponding = () => {
    authorityService.markResponding(alert.id, 'SDRF Mobile Response Unit #4 (Shillong Post)');
    setRefreshKey(prev => prev + 1);
  };

  const handleResolve = () => {
    authorityService.resolveAlert(alert.id, actionNotes || 'Tourist located, assessed, and escorted back to safe perimeter.');
    setRefreshKey(prev => prev + 1);
  };

  const isPanic = alert.type === 'sos' || alert.type === 'panic_offline';

  return (
    <div className="space-y-6">
      {/* Breadcrumbs */}
      <div className="flex items-center gap-2 text-xs text-slate-400">
        <Link to="/authority/alerts" className="hover:text-white flex items-center gap-1">
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Alerts</span>
        </Link>
        <span>/</span>
        <span className="text-slate-200 font-mono font-bold">{alert.id}</span>
      </div>

      {/* Hero Header */}
      <div className={`rounded-2xl p-6 border shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
        isPanic ? 'bg-rose-950/40 border-rose-600 shadow-rose-950/50' : 'bg-slate-900 border-slate-800'
      }`}>
        <div className="flex items-center gap-4">
          <div className={`w-14 h-14 rounded-2xl flex items-center justify-center font-bold text-white shadow-lg ${
            isPanic ? 'bg-rose-600 shadow-rose-950 animate-pulse' : 'bg-slate-800'
          }`}>
            <ShieldAlert className="w-8 h-8" />
          </div>
          <div className="space-y-1">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-slate-800 text-slate-200 border border-slate-700">
                {alert.id}
              </span>
              <span className={`text-xs font-extrabold uppercase px-2.5 py-0.5 rounded-full ${
                currentStatus === 'new' ? 'bg-rose-600 text-white animate-pulse' :
                currentStatus === 'acknowledged' ? 'bg-amber-500 text-slate-900 font-bold' :
                currentStatus === 'responding' ? 'bg-sky-500 text-white' : 'bg-emerald-600 text-white'
              }`}>
                STATUS: {currentStatus.toUpperCase()}
              </span>
              {alert.isSyncedFromOffline && (
                <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase font-mono px-2 py-0.5 rounded bg-amber-950 text-amber-300 border border-amber-800">
                  <Layers className="w-3 h-3" />
                  📶 Offline Event (Synced)
                </span>
              )}
            </div>
            <h1 className="text-2xl font-extrabold text-white tracking-tight">
              {isPanic ? '🆘 PANIC EMERGENCY ALERT' : alert.message}
            </h1>
            <p className="text-xs text-slate-400 flex items-center gap-2">
              <span>Reported: {new Date(alert.timestamp).toLocaleTimeString()} ({new Date(alert.timestamp).toLocaleDateString()})</span>
              <span>•</span>
              <span>Group: {alert.groupId}</span>
            </p>
          </div>
        </div>

        {/* Status Pipeline Visual Indicator (Task 11) */}
        <div className="p-3 bg-slate-850 rounded-xl border border-slate-800 space-y-2">
          <span className="text-[10px] font-bold uppercase text-slate-400 block tracking-wider">
            Operational Response Lifecycle
          </span>
          <div className="flex items-center gap-1.5 text-[11px] font-mono font-bold">
            <span className={`px-2 py-1 rounded ${currentStatus === 'new' ? 'bg-rose-600 text-white' : 'bg-slate-800 text-slate-400'}`}>
              1. NEW
            </span>
            <span className="text-slate-600">→</span>
            <span className={`px-2 py-1 rounded ${currentStatus === 'acknowledged' ? 'bg-amber-500 text-slate-900' : 'bg-slate-800 text-slate-400'}`}>
              2. ACK
            </span>
            <span className="text-slate-600">→</span>
            <span className={`px-2 py-1 rounded ${currentStatus === 'responding' ? 'bg-sky-500 text-white' : 'bg-slate-800 text-slate-400'}`}>
              3. RESPOND
            </span>
            <span className="text-slate-600">→</span>
            <span className={`px-2 py-1 rounded ${currentStatus === 'resolved' ? 'bg-emerald-600 text-white' : 'bg-slate-800 text-slate-400'}`}>
              4. RESOLVED
            </span>
          </div>
        </div>
      </div>

      {/* Main Grid: Live Coordinates Map + Incident Information Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column (7 cols): Map + Response Actions */}
        <div className="lg:col-span-7 space-y-6">
          {/* Response Actions Card (Task 11) */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg space-y-4">
            <h3 className="text-sm font-extrabold text-white flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-rose-400" />
              <span>DISPATCHER RESPONSE CONSOLE</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {/* Button 1: ACKNOWLEDGE */}
              <button
                type="button"
                onClick={handleAcknowledge}
                disabled={currentStatus !== 'new'}
                className={`py-3 px-4 rounded-xl text-xs font-bold transition-all flex flex-col items-center justify-center gap-1 shadow-xs cursor-pointer ${
                  currentStatus === 'new'
                    ? 'bg-amber-500 hover:bg-amber-400 text-slate-950'
                    : 'bg-slate-800/60 text-slate-500 cursor-not-allowed border border-slate-800'
                }`}
              >
                <span className="font-extrabold">1. ACKNOWLEDGE</span>
                <span className="text-[10px] opacity-80">Verify Incident</span>
              </button>

              {/* Button 2: MARK RESPONDING */}
              <button
                type="button"
                onClick={handleMarkResponding}
                disabled={currentStatus === 'new' || currentStatus === 'responding' || currentStatus === 'resolved'}
                className={`py-3 px-4 rounded-xl text-xs font-bold transition-all flex flex-col items-center justify-center gap-1 shadow-xs cursor-pointer ${
                  currentStatus === 'acknowledged'
                    ? 'bg-sky-600 hover:bg-sky-500 text-white shadow-sky-950'
                    : 'bg-slate-800/60 text-slate-500 cursor-not-allowed border border-slate-800'
                }`}
              >
                <span className="font-extrabold">2. MARK RESPONDING</span>
                <span className="text-[10px] opacity-80">Dispatch Field Team</span>
              </button>

              {/* Button 3: RESOLVE */}
              <button
                type="button"
                onClick={handleResolve}
                disabled={currentStatus === 'resolved'}
                className={`py-3 px-4 rounded-xl text-xs font-bold transition-all flex flex-col items-center justify-center gap-1 shadow-xs cursor-pointer ${
                  currentStatus === 'responding' || currentStatus === 'acknowledged'
                    ? 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-emerald-950'
                    : 'bg-slate-800/60 text-slate-500 cursor-not-allowed border border-slate-800'
                }`}
              >
                <span className="font-extrabold">3. RESOLVE INCIDENT</span>
                <span className="text-[10px] opacity-80">Close Incident</span>
              </button>
            </div>

            {/* Resolution Note Input */}
            <div className="pt-2">
              <label className="text-[11px] font-bold text-slate-400 block mb-1">
                Dispatcher Action Notes & Unit Log
              </label>
              <input
                type="text"
                value={actionNotes}
                onChange={(e) => setActionNotes(e.target.value)}
                placeholder="e.g. SDRF Unit #4 escorted tourist back to base camp corridor safely..."
                className="w-full px-3.5 py-2 bg-slate-850 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-hidden focus:border-rose-500"
              />
            </div>
          </div>

          {/* Map Preview */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-extrabold text-sm text-white flex items-center gap-2">
                <MapPin className="w-4 h-4 text-rose-500" />
                <span>INCIDENT LOCATION RADAR FIX</span>
              </h3>
              <span className="text-xs font-mono text-slate-400">
                {alert.location.latitude.toFixed(4)}° N, {alert.location.longitude.toFixed(4)}° E
              </span>
            </div>

            <SafetyMap
              tourists={[tourist]}
              selectedTouristId={tourist.id}
              height="h-80"
            />
          </div>
        </div>

        {/* Right Column (5 cols): Tourist & Kin Metadata (Task 10 & 12) */}
        <div className="lg:col-span-5 space-y-6">
          {/* Tourist & Group Card */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg space-y-4 text-xs">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl bg-slate-800 text-rose-400 flex items-center justify-center font-bold text-sm">
                  {tourist.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <h4 className="font-extrabold text-base text-white">{tourist.name}</h4>
                  <span className="text-slate-400 font-mono">Tourist ID: {tourist.id}</span>
                </div>
              </div>
              <StatusBadge status={tourist.status} size="md" pulse={tourist.status === 'danger'} />
            </div>

            <div className="p-3 bg-slate-850 rounded-xl border border-slate-800 space-y-2">
              <div className="flex justify-between">
                <span className="text-slate-400">Current Safety Score:</span>
                <span className="font-mono font-extrabold text-rose-400 text-sm">
                  {tourist.safetyScore}/100 (Critical)
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Group Association:</span>
                <span className="font-mono font-bold text-white">{alert.groupId || 'NER-1024'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Trip Name:</span>
                <span className="font-bold text-slate-200">{alert.groupName || 'Meghalaya Adventure'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Last Fix Location:</span>
                <span className="font-bold text-slate-200">{alert.location.placeName || 'Remote Mountain Route'}</span>
              </div>
            </div>

            {/* Emergency Kin Contact Card (Task 12) */}
            <div className="p-4 bg-rose-950/30 border border-rose-900/60 rounded-xl space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase text-rose-400 tracking-wider">
                  Emergency Kin Contact (Demo Data)
                </span>
                <PhoneCall className="w-4 h-4 text-rose-400" />
              </div>

              <div>
                <div className="font-extrabold text-white text-sm">
                  {tourist.emergencyContact.name} ({tourist.emergencyContact.relation})
                </div>
                <div className="font-mono text-xs text-rose-300 mt-0.5">
                  {tourist.emergencyContact.phone}
                </div>
              </div>

              <button
                type="button"
                onClick={() => setShowContactModal(true)}
                className="w-full py-2 bg-rose-600/80 hover:bg-rose-600 text-white rounded-lg text-xs font-bold transition-colors cursor-pointer"
              >
                VIEW EMERGENCY PROTOCOL
              </button>
            </div>

            <div className="pt-2 space-y-2">
              <Link
                to={`/authority/tourists/${tourist.id}`}
                className="w-full py-2 px-3 bg-slate-800 hover:bg-slate-750 text-slate-200 rounded-xl font-bold flex items-center justify-center gap-2 border border-slate-700 transition-colors"
              >
                <User className="w-3.5 h-3.5" />
                <span>Open Tourist Profile & Digital ID</span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Emergency Contact Modal */}
      {showContactModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-xs animate-in fade-in">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 max-w-md w-full shadow-2xl space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-rose-600/20 text-rose-400 flex items-center justify-center font-bold">
                <PhoneCall className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-extrabold text-base text-white">Emergency Kin Contact</h3>
                <p className="text-xs text-slate-400">Automated Dispatch Protocol</p>
              </div>
            </div>

            <div className="p-4 bg-slate-850 rounded-xl border border-slate-800 space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-400">Contact Name:</span>
                <span className="font-bold text-white">{tourist.emergencyContact.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Relationship:</span>
                <span className="font-bold text-slate-200">{tourist.emergencyContact.relation}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Direct Phone:</span>
                <span className="font-mono font-extrabold text-rose-400 text-sm">{tourist.emergencyContact.phone}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Blood Group:</span>
                <span className="font-mono font-bold text-slate-200">O+ Positive</span>
              </div>
            </div>

            <p className="text-[11px] text-slate-500">
              * Note: Prototype simulation. No actual cellular calls or SMS broadcasts are transmitted.
            </p>

            <button
              onClick={() => setShowContactModal(false)}
              className="w-full py-2.5 bg-rose-600 text-white font-bold rounded-xl text-xs cursor-pointer hover:bg-rose-500 transition-colors"
            >
              Dismiss Protocol Window
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
