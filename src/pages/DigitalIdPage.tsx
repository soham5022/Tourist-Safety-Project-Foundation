import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { PageHeader } from '../components/common/PageHeader';
import { 
  QrCode, 
  Copy, 
  Download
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

  const isLead = currentTourist.role === 'GROUP_LEAD' || currentTourist.isLeader;
  const syncLoc = currentTourist.lastSynchronizedLocation || currentTourist.lastKnownLocation;

  const emergencyContactDisplay = typeof currentTourist.emergencyContact === 'string'
    ? currentTourist.emergencyContact
    : currentTourist.emergencyContact
    ? `${currentTourist.emergencyContact.name} (${currentTourist.emergencyContact.phone})`
    : '+91 98111 22334';

  return (
    <div className="space-y-4 max-w-5xl mx-auto pb-8">
      <PageHeader
        title="Smart Tourist Digital ID Pass"
        subtitle="Prototype verifiable digital identity credential for tourist group monitoring and checkpost verification."
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Digital Tourist ID' },
        ]}
        actions={
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-white border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors shadow-xs cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Print Credential</span>
            </button>
          </div>
        }
      />

      {/* Member Switcher Strip */}
      <div className="bg-white rounded border border-slate-300 p-3 shadow-xs flex items-center justify-between gap-3 overflow-x-auto">
        <span className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500 shrink-0">
          SELECT MEMBER CREDENTIAL:
        </span>
        <div className="flex items-center gap-1.5">
          {groupMembers.map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setCurrentTourist(m)}
              className={`px-2.5 py-1 rounded text-xs font-semibold transition-colors cursor-pointer flex items-center gap-1 shrink-0 ${
                m.id === currentTourist.id
                  ? 'bg-slate-900 text-white font-bold'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200'
              }`}
            >
              <span>{m.name} ({m.id})</span>
              {(m.isLeader || m.role === 'GROUP_LEAD') && <span className="text-[9px] bg-slate-700 text-white px-1 rounded">Lead</span>}
            </button>
          ))}
        </div>
      </div>

      {/* Primary Smart Tourist ID Card */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
        {/* Main Digital ID Pass (7 cols) */}
        <div className="md:col-span-7 space-y-3">
          <div className="bg-white border border-slate-300 rounded shadow-xs overflow-hidden">
            {/* Pass Header */}
            <div className="bg-slate-900 text-white p-4 flex items-center justify-between border-b border-slate-800">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded bg-brand-700 flex items-center justify-center font-bold text-white text-xs">
                  A
                </div>
                <div>
                  <h3 className="font-bold text-sm tracking-tight text-white">
                    SMART TOURIST SAFETY ID
                  </h3>
                  <p className="text-[10px] text-slate-400 font-mono">
                    State Tourism Safety Grid • North-East Region (Prototype)
                  </p>
                </div>
              </div>

              <div className="text-right">
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-800">
                  STATUS: VALID
                </span>
                <span className="block text-[9px] text-slate-400 font-mono mt-0.5">
                  {isLead ? 'GROUP LEAD' : 'REGISTERED TOURIST'}
                </span>
              </div>
            </div>

            {/* Pass Body Fields */}
            <div className="p-5 space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <span className="text-[10px] font-mono font-bold uppercase text-slate-500 block">
                    Full Name
                  </span>
                  <span className="text-sm font-bold text-slate-900 mt-0.5 block">
                    {currentTourist.name}
                  </span>
                </div>

                <div>
                  <span className="text-[10px] font-mono font-bold uppercase text-slate-500 block">
                    Tourist ID
                  </span>
                  <span className="text-sm font-mono font-bold text-brand-700 mt-0.5 block">
                    {currentTourist.id}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-2 border-t border-slate-200">
                <div>
                  <span className="text-[10px] font-mono font-bold uppercase text-slate-500 block">
                    Group ID & Trip
                  </span>
                  <span className="text-xs font-bold text-slate-800 mt-0.5 block">
                    {currentTourist.tripId || 'NER-1024'} ({currentTrip.name})
                  </span>
                </div>

                <div>
                  <span className="text-[10px] font-mono font-bold uppercase text-slate-500 block">
                    Valid Window
                  </span>
                  <span className="text-xs font-mono font-medium text-slate-700 mt-0.5 block">
                    {currentTourist.validUntil || '2026-08-30'}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-2 border-t border-slate-200">
                <div>
                  <span className="text-[10px] font-mono font-bold uppercase text-slate-500 block">
                    Emergency Contact
                  </span>
                  <span className="text-xs font-mono font-bold text-slate-800 mt-0.5 block">
                    {emergencyContactDisplay}
                  </span>
                </div>

                <div>
                  <span className="text-[10px] font-mono font-bold uppercase text-slate-500 block">
                    Last Sync Coordinates
                  </span>
                  <span className="text-xs font-mono text-slate-800 mt-0.5 block">
                    {syncLoc.latitude.toFixed(6)}, {syncLoc.longitude.toFixed(6)}
                  </span>
                </div>
              </div>

              {/* Cryptographic Hash */}
              <div className="pt-2 border-t border-slate-200 space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono font-bold uppercase text-slate-500">
                    Cryptographic DID Token Hash (SHA-256)
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyHash}
                    className="text-[10px] text-brand-700 hover:text-brand-900 font-bold flex items-center gap-1 cursor-pointer"
                  >
                    <Copy className="w-3 h-3" />
                    <span>{copied ? 'Copied' : 'Copy Hash'}</span>
                  </button>
                </div>
                <div className="p-2 bg-slate-50 border border-slate-200 rounded font-mono text-[10px] text-slate-700 break-all select-all">
                  {currentTourist.digitalIdHash || '0x4f8e21a7bc9033d4e82b7c61f09823ae567b1290'}
                </div>
              </div>
            </div>

            {/* Pass Footer */}
            <div className="bg-slate-50 p-2.5 border-t border-slate-200 text-[10px] font-mono text-slate-500 flex items-center justify-between">
              <span>Issuing Body: Meghalaya Tourism Safety Cell (Prototype)</span>
              <span className="text-emerald-700 font-bold">✓ Cryptographically Signed</span>
            </div>
          </div>
        </div>

        {/* QR Code & Verification Panel (5 cols) */}
        <div className="md:col-span-5 bg-white border border-slate-300 rounded p-4 space-y-3 shadow-xs text-xs">
          <div className="border-b border-slate-200 pb-2">
            <h4 className="font-bold text-slate-900 text-sm">Checkpost Verification QR</h4>
            <p className="text-xs text-slate-500">Scan via checkpost scanner for offline cryptographic verification</p>
          </div>

          <div className="p-4 bg-slate-50 border border-slate-200 rounded flex flex-col items-center justify-center space-y-2">
            <div className="w-40 h-40 bg-white border-2 border-slate-900 rounded p-2 flex items-center justify-center shadow-xs">
              <QrCode className="w-full h-full text-slate-900" />
            </div>
            <span className="font-mono text-[10px] text-slate-600 font-bold">
              ID: {currentTourist.id}
            </span>
          </div>

          <div className="space-y-1.5 text-[11px] text-slate-600">
            <div className="flex items-center justify-between">
              <span>Verification Method:</span>
              <strong className="text-slate-800">Public Key ECDSA</strong>
            </div>
            <div className="flex items-center justify-between">
              <span>Network State:</span>
              <strong className="text-emerald-700">Offline Decodable</strong>
            </div>
            <div className="flex items-center justify-between">
              <span>Sector Post:</span>
              <strong className="text-slate-800">Shillong Sector Post</strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
