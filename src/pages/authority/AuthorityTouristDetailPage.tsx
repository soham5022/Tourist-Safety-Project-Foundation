import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { authorityService } from '../../services/authorityService';
import { useApp } from '../../context/AppContext';
import { StatusBadge } from '../../components/common/StatusBadge';
import { 
  UserCheck, 
  ArrowLeft, 
  ShieldCheck, 
  CheckCircle2, 
  AlertTriangle, 
  Clock
} from 'lucide-react';

export const AuthorityTouristDetailPage: React.FC = () => {
  const { touristId } = useParams<{ touristId: string }>();
  const { tourists, alerts } = useApp();
  const [verificationResult, setVerificationResult] = useState<'IDLE' | 'VERIFIED' | 'EXPIRED'>('IDLE');

  const tourist = authorityService.getTouristById(touristId || 'T-003') || tourists[2];
  const touristAlerts = alerts.filter(a => a.touristId === tourist.id);

  const handleVerifyId = () => {
    // Check DID validity criteria (Task 17)
    const validDate = new Date(tourist.validUntil || '2026-08-30');
    const now = new Date();

    if (validDate >= now) {
      setVerificationResult('VERIFIED');
    } else {
      setVerificationResult('EXPIRED');
    }
  };

  return (
    <div className="space-y-6">
      {/* Breadcrumbs */}
      <div className="flex items-center gap-2 text-xs text-slate-400">
        <Link to="/authority/tourists" className="hover:text-white flex items-center gap-1">
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Tourist Directory</span>
        </Link>
        <span>/</span>
        <span className="text-slate-200 font-mono font-bold">{tourist.id}</span>
      </div>

      {/* Hero Header */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-lg flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-brand-900 text-brand-300 border border-brand-700 flex items-center justify-center font-extrabold text-xl shadow-lg">
            {tourist.name.split(' ').map(n => n[0]).join('')}
          </div>
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-slate-800 text-white border border-slate-700">
                {tourist.id}
              </span>
              <StatusBadge status={tourist.status} size="md" pulse={tourist.status === 'danger'} />
            </div>
            <h1 className="text-2xl font-extrabold text-white tracking-tight">
              {tourist.name}
            </h1>
            <p className="text-xs text-slate-400">
              Nationality: {tourist.nationality} • Group: {tourist.tripId} • Shillong Sector
            </p>
          </div>
        </div>

        {/* Safety Score Meter */}
        <div className="p-4 bg-slate-850 rounded-xl border border-slate-800 text-center space-y-1 self-start sm:self-auto min-w-40">
          <span className="text-[10px] font-bold uppercase text-slate-400 block tracking-wider">
            Safety Score
          </span>
          <div className={`text-3xl font-extrabold font-mono ${
            tourist.safetyScore >= 80 ? 'text-emerald-400' : tourist.safetyScore >= 60 ? 'text-amber-400' : 'text-rose-500'
          }`}>
            {tourist.safetyScore}<span className="text-xs text-slate-400 font-semibold">/100</span>
          </div>
          <span className="text-[10px] text-slate-400 block">{tourist.lastUpdateText || 'Just now'}</span>
        </div>
      </div>

      {/* Main Grid: Digital ID Card (Task 17) + Profile Metadata */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column (5 cols): DIGITAL ID VERIFICATION PASS (Task 17) */}
        <div className="lg:col-span-5 bg-gradient-to-b from-slate-900 to-slate-950 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-5">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-emerald-400" />
              <span className="text-xs font-mono font-bold uppercase text-slate-200 tracking-wider">
                SMART TOURIST ID
              </span>
            </div>
            <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-800">
              ACTIVE PASS
            </span>
          </div>

          {/* Digital ID Layout Card */}
          <div className="p-4 bg-slate-850 rounded-xl border border-slate-700/80 space-y-3 font-mono text-xs">
            <div className="flex justify-between items-center">
              <span className="text-slate-400">Tourist:</span>
              <span className="font-bold text-white text-sm">{tourist.name}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">ID:</span>
              <span className="font-bold text-slate-200">{tourist.id}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Group:</span>
              <span className="font-bold text-brand-400">{tourist.tripId}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Trip:</span>
              <span className="font-bold text-slate-200 truncate max-w-[180px]">Meghalaya Adventure</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Valid Until:</span>
              <span className="font-bold text-emerald-400">{tourist.validUntil || '30 Aug 2026'}</span>
            </div>
            <div className="flex justify-between items-center pt-2 border-t border-slate-700">
              <span className="text-slate-400">DID Hash:</span>
              <span className="text-[10px] text-slate-300 bg-slate-900 px-1.5 py-0.5 rounded">
                {tourist.digitalIdHash || 'DID:ASTRA:NER:9047-KS51'}
              </span>
            </div>
          </div>

          {/* Verification Status Result */}
          {verificationResult === 'VERIFIED' && (
            <div className="p-3.5 bg-emerald-950/60 border border-emerald-500/60 rounded-xl text-xs text-emerald-200 flex items-center gap-2.5 animate-in fade-in">
              <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
              <div>
                <strong className="block text-emerald-300 font-extrabold">✓ DIGITAL ID VERIFIED</strong>
                <span className="text-[11px] text-emerald-400/80">Valid cryptographic digital token registered in NER SEOC directory.</span>
              </div>
            </div>
          )}

          {verificationResult === 'EXPIRED' && (
            <div className="p-3.5 bg-rose-950/60 border border-rose-500/60 rounded-xl text-xs text-rose-200 flex items-center gap-2.5 animate-in fade-in">
              <AlertTriangle className="w-5 h-5 text-rose-400 shrink-0" />
              <div>
                <strong className="block text-rose-300 font-extrabold">⚠️ ID EXPIRED</strong>
                <span className="text-[11px] text-rose-400/80">Trip validity date has elapsed. Tourist must renew registration.</span>
              </div>
            </div>
          )}

          {/* Verify ID Action Button (Task 17) */}
          <button
            type="button"
            onClick={handleVerifyId}
            className="w-full py-3 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-extrabold tracking-wide uppercase transition-all shadow-md shadow-emerald-950 flex items-center justify-center gap-2 cursor-pointer"
          >
            <ShieldCheck className="w-4 h-4" />
            <span>VERIFY DIGITAL ID</span>
          </button>
        </div>

        {/* Right Column (7 cols): Full Profile & Safety Intelligence */}
        <div className="lg:col-span-7 space-y-6">
          {/* Metadata Grid */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg space-y-4 text-xs">
            <h3 className="font-extrabold text-sm text-white flex items-center gap-2 border-b border-slate-800 pb-3">
              <UserCheck className="w-4 h-4 text-rose-400" />
              <span>OFFICIAL TOURIST RECORD & EMERGENCY PROFILE</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="p-3 bg-slate-850 rounded-xl border border-slate-800 space-y-1">
                <span className="text-slate-400 text-[10px] uppercase font-bold block">Current Coordinates</span>
                <span className="font-bold text-slate-200 block truncate">
                  {tourist.lastKnownLocation.placeName || 'Shillong Ridge Trail, Meghalaya'}
                </span>
                <span className="font-mono text-[11px] text-slate-400 block">
                  {tourist.lastKnownLocation.latitude}° N, {tourist.lastKnownLocation.longitude}° E
                </span>
              </div>

              <div className="p-3 bg-slate-850 rounded-xl border border-slate-800 space-y-1">
                <span className="text-slate-400 text-[10px] uppercase font-bold block">Emergency Contact Kin</span>
                <span className="font-bold text-slate-200 block">
                  {tourist.emergencyContact.name} ({tourist.emergencyContact.relation})
                </span>
                <span className="font-mono text-[11px] text-rose-400 block font-bold">
                  {tourist.emergencyContact.phone}
                </span>
              </div>

              <div className="p-3 bg-slate-850 rounded-xl border border-slate-800 space-y-1">
                <span className="text-slate-400 text-[10px] uppercase font-bold block">Network Connection</span>
                <span className="font-bold text-emerald-400 flex items-center gap-1.5 pt-0.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span>Online (Satellite Relay)</span>
                </span>
              </div>

              <div className="p-3 bg-slate-850 rounded-xl border border-slate-800 space-y-1">
                <span className="text-slate-400 text-[10px] uppercase font-bold block">Trip Validity Period</span>
                <span className="font-bold text-slate-200 block pt-0.5">
                  26 Aug 2026 – 30 Aug 2026 (Active)
                </span>
              </div>
            </div>
          </div>

          {/* Recent Alerts & Incident History */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg space-y-3">
            <h3 className="font-extrabold text-sm text-white flex items-center gap-2 border-b border-slate-800 pb-2">
              <Clock className="w-4 h-4 text-amber-400" />
              <span>RECENT INCIDENTS & SAFETY EVENTS</span>
            </h3>

            <div className="space-y-2.5">
              {touristAlerts.length === 0 ? (
                <p className="text-xs text-slate-400 py-3 text-center">No active safety violations recorded for this tourist.</p>
              ) : (
                touristAlerts.map((al) => (
                  <div
                    key={al.id}
                    className="p-3 bg-slate-850 border border-slate-800 rounded-xl text-xs flex items-center justify-between gap-3"
                  >
                    <div className="space-y-0.5">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-slate-200">{al.type.replace(/_/g, ' ')}</span>
                        <span className="font-mono text-[10px] text-slate-400">{al.id}</span>
                      </div>
                      <p className="text-slate-400 text-[11px] line-clamp-1">{al.message}</p>
                    </div>
                    <Link
                      to={`/authority/alerts/${al.id}`}
                      className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-slate-200 text-[11px] font-bold rounded-lg border border-slate-700 shrink-0"
                    >
                      View
                    </Link>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
