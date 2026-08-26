import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { SafetyMap } from '../../components/common/SafetyMap';
import { StatusBadge } from '../../components/common/StatusBadge';
import { 
  Users, 
  UserCheck, 
  Wifi, 
  ArrowRight
} from 'lucide-react';
import type { Tourist } from '../../types';

export const AuthorityLiveMapPage: React.FC = () => {
  const { tourists } = useApp();
  const [selectedTourist, setSelectedTourist] = useState<Tourist>(tourists[2] || tourists[0]); // Default Kabir Shah

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
              LIVE TOURIST & GROUP RADAR
            </h1>
            <span className="text-[10px] font-mono font-bold bg-emerald-950 text-emerald-300 border border-emerald-800 px-2 py-0.5 rounded">
              SATELLITE & BLE MESH
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-0.5">
            Geographic coordinates, group perimeters, and active hazard zones in Meghalaya.
          </p>
        </div>

        {/* Compact Map Legend (Task 5) */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl px-3 py-1.5 flex items-center gap-3 text-[11px] text-slate-300">
          <span className="flex items-center gap-1">🟢 <strong>Safe</strong></span>
          <span className="flex items-center gap-1">🟡 <strong>Caution</strong></span>
          <span className="flex items-center gap-1">🔴 <strong>High Risk</strong></span>
          <span className="flex items-center gap-1">🆘 <strong>Panic</strong></span>
          <span className="flex items-center gap-1">🟠 <strong>Risk Zone</strong></span>
        </div>
      </div>

      {/* Main Grid: Map (8 cols) + Selected Tourist Inspection Panel (4 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Map Centerpiece */}
        <div className="lg:col-span-8 bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-lg space-y-3">
          <SafetyMap
            tourists={tourists}
            selectedTouristId={selectedTourist.id}
            onSelectTourist={(touristId) => {
              const found = tourists.find(t => t.id === touristId);
              if (found) setSelectedTourist(found);
            }}
            height="h-[520px]"
          />
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Click any marker on the map to inspect live officer telemetry.</span>
            <span className="font-mono text-[11px] text-slate-500">Center: Shillong Base (25.5788° N, 91.8933° E)</span>
          </div>
        </div>

        {/* Inspection Panel (Task 6) */}
        <div className="lg:col-span-4 bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg space-y-4 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div>
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-rose-400">
                  MARKER INSPECTOR
                </span>
                <h3 className="text-lg font-extrabold text-white mt-0.5">
                  {selectedTourist.name}
                </h3>
              </div>
              <StatusBadge status={selectedTourist.status} size="md" pulse={selectedTourist.status === 'danger'} />
            </div>

            {/* Telemetry Metrics */}
            <div className="space-y-2.5 text-xs">
              <div className="p-3 bg-slate-850 rounded-xl border border-slate-800 space-y-1.5">
                <div className="flex justify-between">
                  <span className="text-slate-400">Tourist ID:</span>
                  <span className="font-mono font-bold text-white">{selectedTourist.id}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Group ID:</span>
                  <span className="font-mono font-bold text-brand-400">{selectedTourist.tripId}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Safety Score:</span>
                  <span className="font-mono font-extrabold text-rose-400 text-sm">{selectedTourist.safetyScore}/100</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-400">Network Status:</span>
                  <span className="flex items-center gap-1 font-bold text-emerald-400">
                    <Wifi className="w-3.5 h-3.5" />
                    <span>Online (Satellite)</span>
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Last Update:</span>
                  <span className="text-slate-200">{selectedTourist.lastUpdateText || 'Just now'}</span>
                </div>
              </div>

              {/* Coordinates Box */}
              <div className="p-3 bg-slate-850 rounded-xl border border-slate-800 space-y-1">
                <span className="text-[10px] font-bold uppercase text-slate-400 block">Last Known Location</span>
                <div className="font-bold text-slate-200">{selectedTourist.lastKnownLocation.placeName || 'Shillong Sector Fix'}</div>
                <div className="text-[11px] font-mono text-slate-400">
                  {selectedTourist.lastKnownLocation.latitude.toFixed(4)}° N, {selectedTourist.lastKnownLocation.longitude.toFixed(4)}° E
                </div>
              </div>

              {/* Emergency Kin */}
              <div className="p-3 bg-slate-850 rounded-xl border border-slate-800 space-y-1">
                <span className="text-[10px] font-bold uppercase text-slate-400 block">Emergency Kin Contact</span>
                <div className="font-bold text-slate-200">
                  {selectedTourist.emergencyContact.name} ({selectedTourist.emergencyContact.relation})
                </div>
                <div className="text-[11px] font-mono text-slate-400">
                  {selectedTourist.emergencyContact.phone}
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons (Task 6) */}
          <div className="space-y-2 pt-3 border-t border-slate-800">
            <Link
              to={`/authority/tourists/${selectedTourist.id}`}
              className="w-full py-2.5 px-4 bg-rose-600 hover:bg-rose-500 text-white rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer shadow-xs"
            >
              <UserCheck className="w-4 h-4" />
              <span>VIEW FULL PROFILE & DIGITAL ID</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>

            <Link
              to={`/authority/groups/${selectedTourist.tripId}`}
              className="w-full py-2 px-4 bg-slate-800 hover:bg-slate-750 text-slate-200 border border-slate-700 rounded-xl text-xs font-bold transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <Users className="w-4 h-4 text-brand-400" />
              <span>VIEW GROUP ({selectedTourist.tripId})</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
