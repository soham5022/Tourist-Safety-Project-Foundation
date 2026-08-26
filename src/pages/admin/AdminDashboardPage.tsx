import React from 'react';
import { useApp } from '../../context/AppContext';
import { SafetyMap } from '../../components/common/SafetyMap';
import { StatusBadge } from '../../components/common/StatusBadge';
import { 
  ShieldAlert, 
  Building2, 
  FileCheck 
} from 'lucide-react';
import { Link } from 'react-router-dom';

export const AdminDashboardPage: React.FC = () => {
  const { tourists, alerts, officers, sectors } = useApp();
  const activeAlerts = alerts.filter(a => a.status === 'active');

  return (
    <div className="space-y-6">
      {/* Admin Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="text-xl sm:text-2xl font-black text-white tracking-tight">
              CENTRAL TOURIST SAFETY COMMAND
            </h1>
            <span className="text-xs font-mono font-bold bg-brand-600 text-white px-2.5 py-0.5 rounded-full">
              REGIONAL HQ (SEOC)
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-0.5">
            Admin: <strong>System Administrator</strong> (ID #ADM-001) • Multi-Sector Tourist Safety Grid Coverage: North-East Region
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Link
            to="/admin/audit"
            className="px-3.5 py-1.5 bg-slate-800 hover:bg-slate-700 text-emerald-400 border border-slate-700 rounded-xl text-xs font-bold transition-all shadow-xs flex items-center gap-1.5"
          >
            <FileCheck className="w-3.5 h-3.5" />
            <span>Audit Hash Chain</span>
          </Link>
          <Link
            to="/admin/officers"
            className="px-3.5 py-1.5 bg-brand-600 hover:bg-brand-500 text-white rounded-xl text-xs font-bold transition-all shadow-xs flex items-center gap-1.5"
          >
            <Building2 className="w-3.5 h-3.5" />
            <span>Area Officers ({officers.length})</span>
          </Link>
        </div>
      </div>

      {/* 6 Summary Macro KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-6 gap-3 sm:gap-4">
        {/* 1. Total Tourists */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-lg flex flex-col justify-between">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
            Total Tourists
          </span>
          <div className="text-2xl sm:text-3xl font-extrabold text-white font-mono mt-1">
            48
          </div>
          <span className="text-[10px] text-slate-400 mt-1">Across 5 Sectors</span>
        </div>

        {/* 2. Total Groups */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-lg flex flex-col justify-between">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
            Total Groups
          </span>
          <div className="text-2xl sm:text-3xl font-extrabold text-brand-400 font-mono mt-1">
            12
          </div>
          <span className="text-[10px] text-emerald-400 mt-1">10 Nominal • 2 High Risk</span>
        </div>

        {/* 3. Active Alerts */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-lg flex flex-col justify-between">
          <span className="text-[10px] font-bold uppercase tracking-wider text-rose-400">
            Active Alerts
          </span>
          <div className="text-2xl sm:text-3xl font-extrabold text-rose-500 font-mono mt-1">
            {activeAlerts.length}
          </div>
          <span className="text-[10px] text-rose-400/80 mt-1">1 Panic • 1 Zone Breach</span>
        </div>

        {/* 4. High-Risk Groups */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-lg flex flex-col justify-between">
          <span className="text-[10px] font-bold uppercase tracking-wider text-amber-400">
            High-Risk Groups
          </span>
          <div className="text-2xl sm:text-3xl font-extrabold text-amber-400 font-mono mt-1">
            2
          </div>
          <span className="text-[10px] text-amber-400/80 mt-1">NER-1024, NER-1145</span>
        </div>

        {/* 5. Active Officers */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-lg flex flex-col justify-between">
          <span className="text-[10px] font-bold uppercase tracking-wider text-sky-400">
            Active Officers
          </span>
          <div className="text-2xl sm:text-3xl font-extrabold text-sky-400 font-mono mt-1">
            {officers.length}
          </div>
          <span className="text-[10px] text-slate-400 mt-1">Deployed on Field</span>
        </div>

        {/* 6. Incidents Today */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-lg flex flex-col justify-between">
          <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400">
            Incidents Today
          </span>
          <div className="text-2xl sm:text-3xl font-extrabold text-emerald-400 font-mono mt-1">
            5
          </div>
          <span className="text-[10px] text-emerald-400 mt-1">Resolved by Officers</span>
        </div>
      </div>

      {/* REGIONAL SECTORS OVERVIEW CARDS (Task 13 Requirement) */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400">
            REGIONAL SECTORS SAFETY OVERVIEW (NORTH-EAST INDIA):
          </h2>
          <span className="text-[11px] text-slate-500">Live Satellite & BLE Mesh Telemetry</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
          {sectors.map((sec) => (
            <div
              key={sec.id}
              className={`p-4 rounded-2xl border transition-all space-y-2.5 ${
                sec.status === 'danger'
                  ? 'bg-rose-950/30 border-rose-800 shadow-md shadow-rose-950/40'
                  : sec.status === 'caution'
                  ? 'bg-amber-950/30 border-amber-800 shadow-md shadow-amber-950/40'
                  : 'bg-slate-900 border-slate-800'
              }`}
            >
              <div className="flex items-center justify-between">
                <h3 className="font-extrabold text-sm text-white truncate">{sec.name}</h3>
                <StatusBadge status={sec.status} size="sm" pulse={sec.status === 'danger'} />
              </div>

              <div className="text-xs space-y-1 text-slate-400">
                <div className="flex justify-between">
                  <span>Groups / Tourists:</span>
                  <span className="font-mono font-bold text-white">{sec.activeGroups} Grp • {sec.activeTourists} Pax</span>
                </div>
                <div className="flex justify-between">
                  <span>Area Officer:</span>
                  <span className="font-bold text-slate-200 truncate">{sec.assignedOfficerName.replace('Inspector ', '').replace('Sub-Inspector ', '')}</span>
                </div>
              </div>

              <div className="text-[10px] text-slate-500 font-mono pt-1 border-t border-slate-800">
                {sec.lastTelemetry}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Main Grid: Regional Map (7 cols) + Cross-Sector Incidents (5 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column (7 cols): Full Regional Map */}
        <div className="lg:col-span-7 bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
              <h3 className="font-extrabold text-sm text-white">REGIONAL COMMAND RADAR GRID</h3>
            </div>
            <span className="text-xs font-mono text-slate-400">5 Active Sectors</span>
          </div>

          <SafetyMap
            tourists={tourists}
            height="h-96"
          />
        </div>

        {/* Right Column (5 cols): Active Regional Incidents Queue */}
        <div className="lg:col-span-5 bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div className="flex items-center gap-2">
              <ShieldAlert className="w-5 h-5 text-rose-500" />
              <h3 className="font-extrabold text-sm text-white">CROSS-SECTOR INCIDENT QUEUE</h3>
            </div>
            <span className="text-xs font-mono font-bold text-rose-400">
              {activeAlerts.length} Active
            </span>
          </div>

          <div className="space-y-3 overflow-y-auto max-h-[380px] pr-1">
            {activeAlerts.map((al) => {
              const isPanic = al.type === 'sos' || al.type === 'panic_offline';

              return (
                <div
                  key={al.id}
                  className={`p-3.5 rounded-xl border transition-all text-xs space-y-2 ${
                    isPanic
                      ? 'bg-rose-950/40 border-rose-600/60 shadow-md shadow-rose-950/40'
                      : 'bg-slate-850 border-slate-800'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase ${
                      isPanic ? 'bg-rose-600 text-white animate-pulse' : 'bg-amber-600 text-white'
                    }`}>
                      {isPanic ? '🆘 PANIC' : al.type.replace(/_/g, ' ')}
                    </span>
                    <span className="font-mono text-[10px] text-slate-400">
                      {new Date(al.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>

                  <p className="text-slate-200 text-xs font-medium line-clamp-2">
                    {al.message}
                  </p>

                  <div className="flex items-center justify-between text-[11px] text-slate-400 pt-1 border-t border-slate-800">
                    <span>Sector: <strong className="text-white">{al.assignedArea || 'Shillong Sector'}</strong></span>
                    <span>Officer: <strong className="text-brand-400">{al.assignedOfficerName || 'Inspector Ananya Singh'}</strong></span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
