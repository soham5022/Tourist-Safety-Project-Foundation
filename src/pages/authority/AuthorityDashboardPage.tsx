import React from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { authorityService } from '../../services/authorityService';
import { SafetyMap } from '../../components/common/SafetyMap';
import { StatusBadge } from '../../components/common/StatusBadge';
import { 
  Users, 
  UserCheck, 
  AlertTriangle, 
  ShieldAlert, 
  Radio, 
  ArrowRight, 
  ExternalLink,
  Layers
} from 'lucide-react';

export const AuthorityDashboardPage: React.FC = () => {
  const { tourists, groups, alerts } = useApp();

  const authorityGroups = authorityService.getGroups();
  const activeAlerts = alerts.filter(a => a.status === 'active');
  const highRiskGroupsCount = groups.filter(g => g.status === 'danger').length || 2;

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
              TOURIST SAFETY COMMAND CENTER
            </h1>
            <span className="text-[10px] font-mono font-bold bg-rose-950 text-rose-300 border border-rose-800 px-2 py-0.5 rounded">
              LIVE GRID
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-0.5">
            Monitor groups, respond to incidents, and manage tourist safety across North-East Region.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Link
            to="/authority/map"
            className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-xl text-xs font-bold transition-all shadow-xs flex items-center gap-1.5 cursor-pointer"
          >
            <Radio className="w-3.5 h-3.5 text-brand-400" />
            <span>Open Fullscreen Map</span>
          </Link>

          <Link
            to="/authority/alerts"
            className="px-3 py-1.5 bg-rose-600 hover:bg-rose-500 text-white rounded-xl text-xs font-bold transition-all shadow-xs flex items-center gap-1.5 cursor-pointer"
          >
            <AlertTriangle className="w-3.5 h-3.5" />
            <span>Alert Desk ({activeAlerts.length})</span>
          </Link>
        </div>
      </div>

      {/* TASK 2: FOUR LARGE SUMMARY CARDS */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1: ACTIVE GROUPS */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
              Active Groups
            </span>
            <div className="text-3xl font-extrabold text-white font-mono">
              12
            </div>
            <span className="text-[10px] text-emerald-400 block font-medium">8 Safe • 2 Caution • 2 Danger</span>
          </div>
          <div className="w-12 h-12 rounded-xl bg-slate-800 text-brand-400 flex items-center justify-center border border-slate-700">
            <Users className="w-6 h-6" />
          </div>
        </div>

        {/* Card 2: ACTIVE TOURISTS */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
              Active Tourists
            </span>
            <div className="text-3xl font-extrabold text-white font-mono">
              48
            </div>
            <span className="text-[10px] text-slate-400 block">Across 6 NER Sectors</span>
          </div>
          <div className="w-12 h-12 rounded-xl bg-slate-800 text-sky-400 flex items-center justify-center border border-slate-700">
            <UserCheck className="w-6 h-6" />
          </div>
        </div>

        {/* Card 3: ACTIVE ALERTS */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-rose-400 block">
              Active Alerts
            </span>
            <div className="text-3xl font-extrabold text-rose-500 font-mono">
              {activeAlerts.length}
            </div>
            <span className="text-[10px] text-rose-400/80 block font-medium">1 Panic • 2 High-Risk</span>
          </div>
          <div className="w-12 h-12 rounded-xl bg-rose-950/60 text-rose-500 flex items-center justify-center border border-rose-900">
            <ShieldAlert className="w-6 h-6 animate-pulse" />
          </div>
        </div>

        {/* Card 4: HIGH-RISK GROUPS */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-amber-400 block">
              High-Risk Groups
            </span>
            <div className="text-3xl font-extrabold text-amber-400 font-mono">
              {highRiskGroupsCount}
            </div>
            <span className="text-[10px] text-amber-400/80 block font-medium">NER-1024, NER-1145</span>
          </div>
          <div className="w-12 h-12 rounded-xl bg-amber-950/60 text-amber-400 flex items-center justify-center border border-amber-900">
            <AlertTriangle className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Main Grid: Live Map + Priority Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left (7 cols): Live Telemetry Map */}
        <div className="lg:col-span-7 bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-5 shadow-lg space-y-3 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
              <h3 className="font-extrabold text-sm text-white">LIVE TOURIST & GROUP RADAR</h3>
            </div>
            <Link
              to="/authority/map"
              className="text-xs font-bold text-rose-400 hover:text-rose-300 flex items-center gap-1"
            >
              <span>Full View</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <SafetyMap
            tourists={tourists}
            height="h-80 sm:h-96"
          />

          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-400 pt-1 border-t border-slate-800">
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1">🟢 <strong className="text-slate-200">Safe Tourist</strong></span>
              <span className="flex items-center gap-1">🟡 <strong className="text-slate-200">Caution</strong></span>
              <span className="flex items-center gap-1">🔴 <strong className="text-slate-200">High Risk / SOS</strong></span>
            </div>
            <span className="font-mono text-slate-500">Shillong Sector Base Grid</span>
          </div>
        </div>

        {/* Right (5 cols): PRIORITY ALERTS */}
        <div className="lg:col-span-5 bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-5 shadow-lg space-y-4 flex flex-col justify-between">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-rose-600/20 text-rose-400 flex items-center justify-center font-bold">
                <ShieldAlert className="w-4 h-4" />
              </div>
              <div>
                <h3 className="font-extrabold text-sm text-white">PRIORITY ALERTS</h3>
                <p className="text-[11px] text-slate-400">Immediate response queue</p>
              </div>
            </div>
            <Link to="/authority/alerts" className="text-xs font-bold text-rose-400 hover:underline">
              View All ({alerts.length}) →
            </Link>
          </div>

          <div className="space-y-3 overflow-y-auto max-h-[380px] pr-1">
            {activeAlerts.slice(0, 4).map((alert) => {
              const isPanic = alert.type === 'sos' || alert.type === 'panic_offline';
              const isDanger = alert.severity === 'danger';

              return (
                <div
                  key={alert.id}
                  className={`p-3.5 rounded-xl border transition-all text-xs space-y-2.5 ${
                    isPanic
                      ? 'bg-rose-950/40 border-rose-600/60 shadow-md shadow-rose-950/40'
                      : isDanger
                      ? 'bg-rose-950/20 border-rose-800'
                      : 'bg-slate-850 border-slate-800'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className={`px-2 py-0.5 rounded-md text-[10px] font-mono font-bold uppercase ${
                        isPanic
                          ? 'bg-rose-600 text-white animate-pulse'
                          : isDanger
                          ? 'bg-rose-900/80 text-rose-200'
                          : 'bg-amber-900/80 text-amber-200'
                      }`}>
                        {isPanic ? '🆘 PANIC ALERT' : alert.type.replace(/_/g, ' ')}
                      </span>
                      {alert.isSyncedFromOffline && (
                        <span className="inline-flex items-center gap-1 text-[9px] font-bold uppercase font-mono px-1.5 py-0.2 rounded bg-amber-950 text-amber-300 border border-amber-800">
                          <Layers className="w-2.5 h-2.5" />
                          📶 Offline Event
                        </span>
                      )}
                    </div>
                    <span className="text-[10px] text-slate-400 font-mono">
                      {new Date(alert.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>

                  <p className="text-slate-200 text-xs leading-snug font-normal line-clamp-2">
                    {alert.message}
                  </p>

                  <div className="flex items-center justify-between pt-1 border-t border-slate-800/80 text-[11px] text-slate-400">
                    <div className="flex items-center gap-3">
                      <span>Group: <strong className="text-slate-200">{alert.groupId || 'NER-1024'}</strong></span>
                      <span>Tourist: <strong className="text-slate-200">{alert.touristName || 'Kabir Shah'}</strong></span>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <Link
                        to={`/authority/alerts/${alert.id}`}
                        className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all shadow-xs ${
                          isPanic
                            ? 'bg-rose-600 hover:bg-rose-500 text-white'
                            : 'bg-slate-800 hover:bg-slate-750 text-slate-200 border border-slate-700'
                        }`}
                      >
                        {isPanic ? 'RESPOND' : 'View'}
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom Section: ACTIVE GROUPS TABLE (Task 7 & 18) */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-brand-500/20 text-brand-400 flex items-center justify-center font-bold">
              <Users className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-extrabold text-sm text-white">ACTIVE GROUPS IN NORTH-EAST REGION</h3>
              <p className="text-[11px] text-slate-400">Real-time status of 12 registered tourist batches</p>
            </div>
          </div>
          <Link
            to="/authority/groups"
            className="text-xs font-bold text-rose-400 hover:underline flex items-center gap-1"
          >
            <span>All Groups (12)</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Groups Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-850 text-slate-400 uppercase font-mono text-[10px] tracking-wider border-b border-slate-800">
              <tr>
                <th className="py-2.5 px-3">Group ID</th>
                <th className="py-2.5 px-3">Trip / Itinerary</th>
                <th className="py-2.5 px-3">Members</th>
                <th className="py-2.5 px-3">Safety Score</th>
                <th className="py-2.5 px-3">Status</th>
                <th className="py-2.5 px-3">Last Update</th>
                <th className="py-2.5 px-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 font-medium text-slate-300">
              {authorityGroups.slice(0, 5).map((grp) => (
                <tr key={grp.id} className="hover:bg-slate-850/60 transition-colors">
                  <td className="py-3 px-3 font-mono font-bold text-white">
                    {grp.id}
                  </td>
                  <td className="py-3 px-3">
                    <div className="font-semibold text-slate-200">{grp.tripName}</div>
                    <div className="text-[10px] text-slate-500">{grp.destination}</div>
                  </td>
                  <td className="py-3 px-3">
                    <span className="font-mono">{grp.memberIds.length}</span> Active
                  </td>
                  <td className="py-3 px-3">
                    <span className={`font-mono font-bold ${
                      grp.safetyScore >= 80 ? 'text-emerald-400' : grp.safetyScore >= 60 ? 'text-amber-400' : 'text-rose-400'
                    }`}>
                      {grp.safetyScore}/100
                    </span>
                  </td>
                  <td className="py-3 px-3">
                    <StatusBadge status={grp.status} size="sm" pulse={grp.status === 'danger'} />
                  </td>
                  <td className="py-3 px-3 text-slate-400 text-[11px]">
                    {grp.lastUpdateText || 'Just now'}
                  </td>
                  <td className="py-3 px-3 text-right">
                    <Link
                      to={`/authority/groups/${grp.id}`}
                      className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-750 text-slate-200 border border-slate-700 text-[11px] font-bold transition-all inline-flex items-center gap-1 cursor-pointer"
                    >
                      <span>View</span>
                      <ExternalLink className="w-3 h-3 text-slate-400" />
                    </Link>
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
