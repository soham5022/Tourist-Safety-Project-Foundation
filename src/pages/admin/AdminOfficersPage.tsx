import React from 'react';
import { useApp } from '../../context/AppContext';
import { Link } from 'react-router-dom';

export const AdminOfficersPage: React.FC = () => {
  const { officers } = useApp();

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="text-xl sm:text-2xl font-black text-white tracking-tight">
              AREA SAFETY OFFICERS REGISTRY
            </h1>
            <span className="text-xs font-mono font-bold bg-brand-600 text-white px-2.5 py-0.5 rounded-full">
              {officers.length} OFFICERS DEPLOYED
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-0.5">
            Real-time deployment status and assigned geographical sectors across North-East Region.
          </p>
        </div>

        <Link
          to="/admin"
          className="px-3.5 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 w-fit"
        >
          <span>← Back to Command Center</span>
        </Link>
      </div>

      {/* Officers Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-lg space-y-4">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-850 text-slate-400 uppercase font-mono text-[10px] tracking-wider border-b border-slate-800">
              <tr>
                <th className="py-3 px-3">Officer</th>
                <th className="py-3 px-3">Badge No.</th>
                <th className="py-3 px-3">Assigned Sector</th>
                <th className="py-3 px-3">Status</th>
                <th className="py-3 px-3">Active Incidents</th>
                <th className="py-3 px-3">Contact</th>
                <th className="py-3 px-3">Last Activity</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 font-medium text-slate-300">
              {officers.map((off) => (
                <tr key={off.id} className="hover:bg-slate-850/60 transition-colors">
                  <td className="py-3.5 px-3">
                    <div className="font-bold text-white text-sm">{off.name}</div>
                    <div className="text-[10px] font-mono text-slate-400">{off.id}</div>
                  </td>
                  <td className="py-3.5 px-3 font-mono font-bold text-brand-400">
                    {off.badgeNumber}
                  </td>
                  <td className="py-3.5 px-3">
                    <span className="font-bold text-slate-200">{off.assignedArea}</span>
                  </td>
                  <td className="py-3.5 px-3">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase ${
                      off.status === 'active'
                        ? 'bg-emerald-950 text-emerald-300 border border-emerald-800'
                        : 'bg-sky-950 text-sky-300 border border-sky-800'
                    }`}>
                      {off.status === 'active' ? '🟢 Active Patrol' : '🔵 Responding'}
                    </span>
                  </td>
                  <td className="py-3.5 px-3">
                    <span className={`font-mono font-bold ${off.activeIncidentsCount > 0 ? 'text-rose-400' : 'text-slate-400'}`}>
                      {off.activeIncidentsCount} Incident{off.activeIncidentsCount === 1 ? '' : 's'}
                    </span>
                  </td>
                  <td className="py-3.5 px-3 font-mono text-slate-400">
                    {off.phone}
                  </td>
                  <td className="py-3.5 px-3 text-slate-400 text-[11px]">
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
