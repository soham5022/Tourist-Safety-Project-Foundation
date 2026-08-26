import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { PageHeader } from '../components/common/PageHeader';
import { StatusBadge } from '../components/common/StatusBadge';
import { 
  QrCode, 
  ShieldCheck, 
  CheckCircle2, 
  Lock, 
  Copy, 
  Heart, 
  Download,
  Info,
  Compass
} from 'lucide-react';

export const DigitalIdPage: React.FC = () => {
  const { currentTourist, currentTrip, groupMembers, setCurrentTourist } = useApp();
  const [copied, setCopied] = useState(false);

  const handleCopyHash = () => {
    if (currentTourist.digitalIdHash) {
      navigator.clipboard.writeText(currentTourist.digitalIdHash);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <PageHeader
        title="Digital Tourist ID Card"
        subtitle="Time-bound, offline-verifiable digital identity pass for tourist monitoring and checkpost verification in North-East India."
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Digital Tourist ID' },
        ]}
        actions={
          <div className="flex items-center gap-2">
            <button
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors shadow-xs cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Print / Save ID</span>
            </button>
          </div>
        }
      />

      {/* Member Switcher Strip */}
      <div className="bg-white rounded-xl border border-slate-200 p-3 shadow-subtle flex items-center justify-between gap-3 overflow-x-auto">
        <span className="text-xs font-bold uppercase tracking-wider text-slate-500 shrink-0">
          Switch Member Credential:
        </span>
        <div className="flex items-center gap-2">
          {groupMembers.map((m) => (
            <button
              key={m.id}
              onClick={() => setCurrentTourist(m)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer flex items-center gap-1.5 shrink-0 ${
                m.id === currentTourist.id
                  ? 'bg-brand-600 text-white shadow-xs'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
              }`}
            >
              <span>{m.name} ({m.id})</span>
              {m.isLeader && <span className="text-[10px] bg-white/20 px-1 rounded">Lead</span>}
            </button>
          ))}
        </div>
      </div>

      {/* Primary Smart Tourist ID Card (Task 3 Specification) */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* Main Digital ID Credential (7 cols) */}
        <div className="md:col-span-7 space-y-4">
          <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-brand-950 text-white rounded-2xl border border-slate-700 p-6 sm:p-8 shadow-elevated relative overflow-hidden">
            {/* Background Hologram Glow */}
            <div className="absolute top-0 right-0 w-48 h-48 bg-brand-500/10 rounded-full blur-2xl pointer-events-none" />

            {/* Card Header */}
            <div className="flex items-start justify-between border-b border-slate-700/80 pb-4">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-brand-600 border border-brand-400/30 flex items-center justify-center text-white shadow-md">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-extrabold text-base tracking-wider text-white">
                    SMART TOURIST ID
                  </h3>
                  <p className="text-[11px] text-slate-400">
                    Tourist Safety & Incident Grid • North-East Region
                  </p>
                </div>
              </div>

              <div className="flex flex-col items-end gap-1">
                <span className="font-mono text-[10px] uppercase font-extrabold px-2.5 py-1 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                  STATUS: ACTIVE
                </span>
                <span className="text-[10px] text-slate-400">Verified Token</span>
              </div>
            </div>

            {/* Credential Data Fields */}
            <div className="py-6 space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <span className="text-slate-400 text-[10px] uppercase font-bold tracking-wider block">
                    Tourist Name
                  </span>
                  <span className="text-base font-extrabold text-white mt-0.5 block">
                    {currentTourist.name}
                  </span>
                </div>

                <div>
                  <span className="text-slate-400 text-[10px] uppercase font-bold tracking-wider block">
                    Tourist ID
                  </span>
                  <span className="text-base font-mono font-extrabold text-brand-300 mt-0.5 block">
                    {currentTourist.id}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-2 border-t border-slate-800">
                <div>
                  <span className="text-slate-400 text-[10px] uppercase font-bold tracking-wider block">
                    Current Trip
                  </span>
                  <span className="text-sm font-bold text-white mt-0.5 block">
                    {currentTourist.tripName || currentTrip.name}
                  </span>
                </div>

                <div>
                  <span className="text-slate-400 text-[10px] uppercase font-bold tracking-wider block">
                    Group ID
                  </span>
                  <span className="text-sm font-mono font-bold text-emerald-400 mt-0.5 block">
                    {currentTourist.tripId}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-2 border-t border-slate-800">
                <div>
                  <span className="text-slate-400 text-[10px] uppercase font-bold tracking-wider block">
                    Valid Until
                  </span>
                  <span className="text-xs font-mono font-bold text-slate-200 mt-0.5 block">
                    {currentTourist.validUntil || '30 Aug 2026'}
                  </span>
                </div>

                <div>
                  <span className="text-slate-400 text-[10px] uppercase font-bold tracking-wider block">
                    Emergency Contact
                  </span>
                  <span className="text-xs font-mono font-bold text-slate-200 mt-0.5 block">
                    {currentTourist.emergencyContact.phone}
                  </span>
                </div>
              </div>
            </div>

            {/* QR Code & Proof Segment */}
            <div className="pt-4 border-t border-slate-700/80 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3.5">
                {/* Visual QR Code box */}
                <div className="w-20 h-20 bg-white p-2 rounded-xl border-2 border-brand-400/40 flex items-center justify-center shrink-0 shadow-md">
                  <QrCode className="w-16 h-16 text-slate-900" />
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-1 text-[11px] text-emerald-400 font-semibold">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Scannable Demo QR</span>
                  </div>
                  <p className="text-[10px] text-slate-400 leading-tight">
                    Readable by offline forest ranger terminals & BLE mesh beacons.
                  </p>
                </div>
              </div>

              <div className="text-right">
                <span className="text-[10px] text-slate-400 font-mono block">Issuing Authority</span>
                <span className="text-xs font-mono font-bold text-white">ASTRA-NER SECURE GRID</span>
              </div>
            </div>
          </div>

          {/* Cryptographic DID Token Card */}
          <div className="p-4 bg-white rounded-xl border border-slate-200 shadow-subtle text-xs space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-semibold text-slate-700 flex items-center gap-1.5">
                <Lock className="w-3.5 h-3.5 text-brand-600" />
                <span>Decentralized Identity (DID) Token Hash</span>
              </span>
              <button
                onClick={handleCopyHash}
                className="text-brand-600 hover:text-brand-800 font-semibold flex items-center gap-1 cursor-pointer"
              >
                <Copy className="w-3 h-3" />
                <span>{copied ? 'Copied!' : 'Copy Hash'}</span>
              </button>
            </div>
            <div className="p-2.5 bg-slate-50 rounded-lg font-mono text-[11px] text-slate-600 break-all border border-slate-200">
              {currentTourist.digitalIdHash}
            </div>
          </div>
        </div>

        {/* Right Column: Prototype Notice & Supporting Pass Data (5 cols) */}
        <div className="md:col-span-5 space-y-4">
          {/* MANDATORY PROTOTYPE EXPLANATION (Task 3 Requirement) */}
          <div className="p-4 bg-amber-50 rounded-xl border border-amber-200 text-xs text-amber-900 space-y-2 shadow-xs">
            <div className="flex items-center gap-2 font-bold text-amber-950">
              <Info className="w-4 h-4 text-amber-700 shrink-0" />
              <span>Digital Identity Notice</span>
            </div>
            <p className="text-[11px] leading-relaxed text-amber-900">
              "This prototype uses a temporary, time-bound digital identity. Production deployment would integrate with authorized government identity systems."
            </p>
          </div>

          {/* Trip Summary Card */}
          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-subtle space-y-3 text-xs">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
              <div className="flex items-center gap-2">
                <Compass className="w-4 h-4 text-brand-600" />
                <h4 className="font-bold text-slate-900 text-sm">Linked Trip Details</h4>
              </div>
              <StatusBadge status="safe" label="Active Trip" size="sm" />
            </div>

            <div className="space-y-2 text-slate-600">
              <div className="flex justify-between">
                <span className="text-slate-500">Trip Name:</span>
                <span className="font-bold text-slate-800">{currentTrip.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Destination:</span>
                <span className="font-semibold text-slate-800">{currentTrip.destination}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Validity Dates:</span>
                <span className="font-mono text-slate-700">{currentTrip.startDate} – {currentTrip.endDate}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Group ID:</span>
                <span className="font-mono font-bold text-brand-600">{currentTourist.tripId}</span>
              </div>
            </div>
          </div>

          {/* Medical Emergency Profile */}
          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-subtle space-y-3 text-xs">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
              <div className="flex items-center gap-2">
                <Heart className="w-4 h-4 text-rose-600" />
                <h4 className="font-bold text-slate-900 text-sm">Emergency Medical Card</h4>
              </div>
              <span className="text-[10px] uppercase font-bold text-slate-400 font-mono">Encrypted</span>
            </div>

            <div className="space-y-2 text-slate-600">
              <div className="flex justify-between">
                <span className="text-slate-500">Blood Group:</span>
                <span className="font-bold text-slate-900">{currentTourist.bloodGroup || 'O+'}</span>
              </div>
              <div>
                <span className="text-slate-500 block mb-0.5">Medical Notes:</span>
                <p className="p-2 bg-rose-50/50 rounded border border-rose-100 text-rose-900 font-medium">
                  {currentTourist.medicalNotes || 'No known allergies or chronic medical conditions.'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
