import React from 'react';
import { useApp } from '../context/AppContext';
import { PageHeader } from '../components/common/PageHeader';
import { StatusBadge } from '../components/common/StatusBadge';
import { OfflineIndicator } from '../components/common/OfflineIndicator';
import { 
  ShieldAlert, 
  MapPin
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const EmergencyPage: React.FC = () => {
  const { 
    currentTourist, 
    currentGroup, 
    isSosActive, 
    triggerSOS, 
    dismissSOS, 
    isOffline 
  } = useApp();

  const navigate = useNavigate();

  const handleToggleSOS = () => {
    if (isSosActive) {
      dismissSOS();
    } else {
      triggerSOS('EMERGENCY SOS: Immediate field assistance requested by tourist!');
      navigate('/alerts');
    }
  };

  const EMERGENCY_HOTLINES = [
    { title: 'National Emergency Number', number: '112', desc: 'Police, Fire & Unified Dispatch' },
    { title: 'Medical Emergency Services', number: '108', desc: 'Ambulance & High-Altitude First Aid' },
    { title: 'India Tourism Helpline', number: '1363', desc: '24/7 Multi-language Tourist Assistance' },
    { title: 'State Disaster Ops (SEOC Meghalaya)', number: '1070', desc: 'Search & Rescue / Severe Weather Line' },
  ];

  const loc = currentTourist.lastKnownLocation;
  const syncLoc = currentTourist.lastSynchronizedLocation || loc;

  return (
    <div className="space-y-4 max-w-4xl mx-auto pb-8">
      <PageHeader
        title="Emergency Assistance & SOS Dispatch"
        subtitle={`Instant incident trigger for ${currentTourist.name} (ID #${currentTourist.id}) • Group: ${currentGroup.id}`}
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Tourist Dashboard', href: '/tourist' },
          { label: 'Emergency SOS' },
        ]}
        badge={<StatusBadge status={isSosActive ? 'danger' : 'safe'} pulse={isSosActive} />}
      />

      {/* Main Emergency Control Box */}
      <div className={`p-6 rounded border text-center space-y-5 shadow-xs transition-colors ${
        isSosActive
          ? 'bg-rose-50 border-rose-400 text-rose-950'
          : 'bg-white border-slate-300 text-slate-900'
      }`}>
        <div className="max-w-lg mx-auto space-y-1.5">
          <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-rose-700 block">
            {isOffline ? 'OFFLINE EMERGENCY PROTOCOL' : 'LIVE SEOC POLICE DISPATCH'}
          </span>
          <h2 className="text-xl font-bold tracking-tight">
            {isSosActive ? 'EMERGENCY SOS IS CURRENTLY ACTIVE' : 'BROADCAST EMERGENCY DISTRESS'}
          </h2>
          <p className="text-xs text-slate-600">
            {isOffline
              ? 'Device is disconnected from cellular network. Triggering SOS stores an encrypted record locally and relays it across Bluetooth mesh.'
              : 'Directly transmits your 6-decimal coordinates to Inspector Ananya Singh (Shillong Post) and Regional SEOC dispatch.'}
          </p>
        </div>

        {/* SOS Action Button */}
        <div className="flex justify-center py-2">
          <button
            type="button"
            onClick={handleToggleSOS}
            className={`px-8 py-4 rounded font-bold text-sm transition-colors cursor-pointer shadow-xs flex items-center gap-2 ${
              isSosActive
                ? 'bg-slate-900 hover:bg-slate-800 text-white'
                : 'bg-rose-700 hover:bg-rose-800 text-white'
            }`}
          >
            <ShieldAlert className="w-5 h-5" />
            <span>{isSosActive ? 'CANCEL ACTIVE EMERGENCY SOS' : 'TRIGGER EMERGENCY SOS'}</span>
          </button>
        </div>

        {/* Location Fix & Network Pill */}
        <div className="flex flex-wrap items-center justify-center gap-2 text-xs pt-2 border-t border-slate-200">
          <div className="px-2.5 py-1 rounded bg-slate-100 border border-slate-200 text-slate-700 font-mono text-[11px] flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-slate-500" />
            <span>Fix: {syncLoc.latitude.toFixed(6)}, {syncLoc.longitude.toFixed(6)}</span>
          </div>

          <div className="px-2.5 py-1 rounded bg-slate-100 border border-slate-200 text-slate-700 font-mono text-[11px]">
            Accuracy: {loc.accuracyMeters ? `${loc.accuracyMeters}m` : '6m'}
          </div>

          <OfflineIndicator showToggle={false} compact={true} />
        </div>
      </div>

      {/* Emergency Hotlines Table/Grid */}
      <div className="bg-white rounded border border-slate-300 p-4 space-y-3 shadow-xs">
        <div className="border-b border-slate-200 pb-2">
          <h3 className="font-bold text-sm text-slate-900">DIRECT EMERGENCY HELPLINES</h3>
          <p className="text-xs text-slate-500">Government emergency response contacts for Meghalaya & North-East Region</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
          {EMERGENCY_HOTLINES.map((h, i) => (
            <div
              key={i}
              className="p-3 bg-slate-50 rounded border border-slate-200 flex items-center justify-between"
            >
              <div>
                <span className="font-bold text-slate-900 block">{h.title}</span>
                <span className="text-[11px] text-slate-500">{h.desc}</span>
              </div>
              <a
                href={`tel:${h.number}`}
                className="px-3 py-1 bg-white border border-slate-300 rounded font-mono font-bold text-brand-700 text-xs hover:bg-slate-50 transition-colors shrink-0"
              >
                {h.number}
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
