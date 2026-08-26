import React from 'react';
import { useApp } from '../context/AppContext';
import { PageHeader } from '../components/common/PageHeader';
import { StatusBadge } from '../components/common/StatusBadge';
import { OfflineIndicator } from '../components/common/OfflineIndicator';
import { 
  ShieldAlert, 
  MapPin, 
  Phone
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

  return (
    <div className="space-y-6">
      <PageHeader
        title="EMERGENCY ASSISTANCE & SOS"
        subtitle={`Instant incident trigger for ${currentTourist.name} • Group: ${currentGroup.id} • Offline-First Mesh Enabled.`}
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Tourist Dashboard', href: '/tourist' },
          { label: 'Emergency SOS' },
        ]}
        badge={<StatusBadge status={isSosActive ? 'danger' : 'safe'} pulse={isSosActive} />}
      />

      {/* Large Emergency Hero Card */}
      <div className={`p-6 sm:p-8 rounded-3xl border text-center space-y-6 shadow-xl transition-all ${
        isSosActive
          ? 'bg-rose-600 text-white border-rose-500 shadow-rose-900/50'
          : 'bg-gradient-to-b from-slate-900 to-slate-950 text-white border-slate-800'
      }`}>
        <div className="max-w-xl mx-auto space-y-2">
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-rose-400 block">
            {isOffline ? 'OFFLINE EMERGENCY PROTOCOL' : 'LIVE SEOC SATELLITE DISPATCH'}
          </span>
          <h2 className="text-2xl sm:text-4xl font-black tracking-tight">
            {isSosActive ? '🆘 EMERGENCY SOS IS ACTIVE!' : 'NEED IMMEDIATE HELP?'}
          </h2>
          <p className="text-xs sm:text-sm text-slate-300">
            {isOffline
              ? 'Device is disconnected from cellular network. Pressing SOS will register your emergency on this device and synchronize immediately when signal returns.'
              : 'Pressing the button immediately notifies State Emergency Operations (SEOC), Tourism Police, and your group leader with live coordinates.'}
          </p>
        </div>

        {/* Big SOS Button */}
        <div className="flex justify-center py-4">
          <button
            type="button"
            onClick={handleToggleSOS}
            className={`w-44 h-44 sm:w-52 sm:h-52 rounded-full flex flex-col items-center justify-center gap-2 font-black transition-all cursor-pointer shadow-2xl border-4 active:scale-95 ${
              isSosActive
                ? 'bg-white text-rose-600 border-rose-300 animate-pulse hover:bg-slate-100'
                : 'bg-rose-600 hover:bg-rose-500 text-white border-rose-400 shadow-rose-950/80 hover:scale-105'
            }`}
          >
            <ShieldAlert className="w-12 h-12 sm:w-16 sm:h-16" />
            <span className="text-2xl sm:text-3xl font-black tracking-wider">
              {isSosActive ? 'CANCEL SOS' : '🆘 SOS'}
            </span>
            <span className="text-[10px] sm:text-xs uppercase font-mono font-bold tracking-widest opacity-90">
              {isSosActive ? 'Click to deactivate' : 'Hold or Tap'}
            </span>
          </button>
        </div>

        {/* Location Fix & Network Pill */}
        <div className="flex flex-wrap items-center justify-center gap-3 text-xs">
          <div className="px-3.5 py-1.5 rounded-full bg-slate-800/80 border border-slate-700 text-slate-200 flex items-center gap-2">
            <MapPin className="w-3.5 h-3.5 text-rose-400" />
            <span>Fix: <strong>{currentTourist.lastKnownLocation.placeName || 'Shillong Ridge Trail'}</strong></span>
          </div>

          <div className="px-3.5 py-1.5 rounded-full bg-slate-800/80 border border-slate-700 text-slate-200 flex items-center gap-2">
            <OfflineIndicator compact={true} />
          </div>
        </div>
      </div>

      {/* Emergency Hotlines Directory */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-subtle space-y-4">
        <div className="flex items-center gap-2.5 border-b border-slate-100 pb-3">
          <div className="w-9 h-9 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center font-bold">
            <Phone className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-extrabold text-base text-slate-900">Emergency Hotlines (North-East Region)</h3>
            <p className="text-xs text-slate-500">Official Government & Tourist Assistance Lines</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {EMERGENCY_HOTLINES.map((line) => (
            <div
              key={line.number}
              className="p-4 bg-slate-50 rounded-xl border border-slate-200/80 flex items-center justify-between gap-3 text-xs"
            >
              <div>
                <strong className="text-slate-900 font-bold text-sm block">{line.title}</strong>
                <span className="text-slate-500 text-[11px] block mt-0.5">{line.desc}</span>
              </div>
              <span className="font-mono text-base font-extrabold text-rose-600 bg-rose-50 border border-rose-200 px-3 py-1.5 rounded-xl">
                {line.number}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
