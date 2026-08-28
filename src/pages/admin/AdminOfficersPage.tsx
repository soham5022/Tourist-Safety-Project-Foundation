import React from 'react';
import { useApp } from '../../context/AppContext';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export const AdminOfficersPage: React.FC = () => {
  const { officers } = useApp();

  return (
    <div className="space-y-4 max-w-6xl mx-auto pb-8">
      {/* Header */}
      <div className="bg-white border border-slate-300 rounded p-4 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="space-y-0.5">
          <div className="flex items-center gap-2">
            <h1 className="font-extrabold text-base text-slate-900 tracking-tight">
              AREA SAFETY OFFICERS REGISTRY
            </h1>
            <span className="text-slate-400">|</span>
            <span className="text-xs font-mono font-bold text-brand-800 bg-brand-50 border border-brand-200 px-2 py-0.5 rounded">
              {officers.length} SECTOR OFFICERS
            </span>
          </div>
          <p className="text-xs text-slate-500">
            Real-time deployment status and assigned geographical sectors across North-East Region.
          </p>
        </div>

        <Link
          to="/admin"
          className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-300 rounded text-xs font-semibold flex items-center gap-1.5 transition-colors w-fit"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Command Center</span>
        </Link>
      </div>

      {/* Officers Table */}
      <div className="bg-white border border-slate-300 rounded p-4 shadow-xs space-y-3">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-50 text-slate-600 uppercase font-mono text-[10px] font-bold tracking-wider border-b border-slate-200">
                <th className="py-2.5 px-3">Officer Name</th>
                <th className="py-2.5 px-3">Badge No.</th>
                <th className="py-2.5 px-3">Assigned Sector</th>
                <th className="py-2.5 px-3">Patrol Status</th>
                <th className="py-2.5 px-3">Active Incidents</th>
                <th className="py-2.5 px-3">Contact</th>
                <th className="py-2.5 px-3">Last Telemetry</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium text-slate-800">
              {officers.map((off) => (
                <tr key={off.id} className="hover:bg-slate-50 transition-colors">
                  <td className="py-3 px-3">
                    <div className="font-bold text-slate-900">{off.name}</div>
                    <div className="text-[10px] font-mono text-slate-500">{off.id}</div>
                  </td>
                  <td className="py-3 px-3 font-mono font-bold text-brand-700">
                    {off.badgeNumber}
                  </td>
                  <td className="py-3 px-3">
                    <span className="font-semibold text-slate-800">{off.assignedArea}</span>
                  </td>
                  <td className="py-3 px-3">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase ${
                      off.status === 'active'
                        ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                        : 'bg-sky-50 text-sky-800 border border-sky-200'
                    }`}>
                      {off.status === 'active' ? 'Active Patrol' : 'Responding'}
                    </span>
                  </td>
                  <td className="py-3 px-3 font-mono">
                    <span className={off.activeIncidentsCount > 0 ? 'text-rose-700 font-bold' : 'text-slate-500'}>
                      {off.activeIncidentsCount} Incident{off.activeIncidentsCount === 1 ? '' : 's'}
                    </span>
                  </td>
                  <td className="py-3 px-3 font-mono text-slate-700">
                    {off.phone}
                  </td>
                  <td className="py-3 px-3 text-slate-500 text-[11px]">
                    {off.lastActivity}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
