import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { PageHeader } from '../components/common/PageHeader';
import { StatCard } from '../components/common/StatCard';
import { AlertCard } from '../components/common/AlertCard';
import { StatusBadge } from '../components/common/StatusBadge';
import { MapContainer } from '../components/common/MapContainer';
import { EmptyState } from '../components/common/EmptyState';
import { 
  Users, 
  UserCheck, 
  AlertTriangle, 
  ShieldAlert, 
  Radio, 
  Search, 
  ExternalLink,
  RefreshCw
} from 'lucide-react';
import { Link } from 'react-router-dom';

export const AuthorityDashboardPage: React.FC = () => {
  const { stats, groups, alerts, resolveAlert } = useApp();
  const [filterRegion, setFilterRegion] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState<string>('');

  const activeAlertsList = alerts.filter(a => a.status !== 'resolved');

  const filteredGroups = groups.filter(g => {
    if (filterRegion !== 'all' && g.region.toLowerCase() !== filterRegion.toLowerCase()) return false;
    if (filterStatus !== 'all' && g.status !== filterStatus) return false;
    if (searchTerm && !g.name.toLowerCase().includes(searchTerm.toLowerCase()) && !g.destination.toLowerCase().includes(searchTerm.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="space-y-6">
      <PageHeader
        title="Authority Command & Incident Monitoring"
        subtitle="North-East Region (NER) Multi-Agency Tourist Tracking & Emergency Response Hub"
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Authority Dashboard' },
        ]}
        actions={
          <div className="flex items-center gap-2">
            <button
              onClick={() => window.location.reload()}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-white border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors shadow-xs cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Refresh Telemetry</span>
            </button>
            <Link
              to="/alerts"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-rose-600 hover:bg-rose-700 text-xs font-semibold text-white transition-colors shadow-xs"
            >
              <ShieldAlert className="w-4 h-4" />
              <span>Incident Response Center ({activeAlertsList.length})</span>
            </Link>
          </div>
        }
      />

      {/* Task 11: 4 Key Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Active Groups"
          value={stats.activeGroups}
          subtitle="Monitored in North-East Region"
          icon={Users}
          variant="brand"
          trend={{ value: '+2 new groups today', isPositive: true }}
        />

        <StatCard
          title="Active Tourists"
          value={stats.activeTourists}
          subtitle="Registered on live digital mesh"
          icon={UserCheck}
          variant="safe"
          trend={{ value: '48 verified IDs', isPositive: true }}
        />

        <StatCard
          title="Active Alerts"
          value={stats.activeAlerts}
          subtitle="Requiring response or dispatch"
          icon={AlertTriangle}
          variant={stats.activeAlerts > 0 ? 'danger' : 'default'}
          trend={{ value: `${stats.resolvedIncidentsToday} resolved today`, isPositive: true }}
        />

        <StatCard
          title="High Risk Groups"
          value={stats.highRiskGroups}
          subtitle="In weather or border proximity"
          icon={ShieldAlert}
          variant={stats.highRiskGroups > 0 ? 'caution' : 'safe'}
        />
      </div>

      {/* Main Grid: Live Radar Map & Active Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Radar Map Overview (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          <MapContainer
            title="North-East India Operational Sector Radar"
            centerLabel="NER Central Command (Meghalaya / Assam / Arunachal)"
            height="h-80 sm:h-96"
          />

          {/* Rapid Action Dispatch Alert Banner */}
          <div className="bg-slate-900 text-white rounded-xl p-4 border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2.5">
              <Radio className="w-4 h-4 text-emerald-400 animate-pulse" />
              <div>
                <span className="font-bold text-slate-200">Offline Relay Drone Link: </span>
                <span className="text-slate-400">Autonomous relay repeaters airborne over Sohra & Tawang corridors.</span>
              </div>
            </div>
            <span className="font-mono text-[11px] text-emerald-400 bg-emerald-950 px-2.5 py-1 rounded border border-emerald-800">
              Mesh Signal: 99.1%
            </span>
          </div>
        </div>

        {/* Live Alerts Stream (5 cols) */}
        <div className="lg:col-span-5 space-y-3 flex flex-col">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-sm text-slate-900 flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-rose-600" />
              <span>Live Emergency Feed ({activeAlertsList.length} Active)</span>
            </h3>
            <Link to="/alerts" className="text-xs font-semibold text-brand-600 hover:underline">
              View All Alerts →
            </Link>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto max-h-[460px] pr-1">
            {activeAlertsList.length === 0 ? (
              <EmptyState
                title="All Clear"
                description="No active emergency alerts or breaches reported at this time."
              />
            ) : (
              activeAlertsList.map((alert) => (
                <AlertCard
                  key={alert.id}
                  alert={alert}
                  onResolve={resolveAlert}
                />
              ))
            )}
          </div>
        </div>
      </div>

      {/* Monitored Groups Table & Filter Section */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-subtle overflow-hidden">
        {/* Table Toolbar */}
        <div className="p-4 sm:p-5 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="font-bold text-base text-slate-900">All Monitored Tourist Groups ({groups.length})</h3>
            <p className="text-xs text-slate-500">Live safety score, destination, and telemetry status</p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {/* Search Input */}
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
              <input
                type="text"
                placeholder="Search groups or trails..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-8 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
              />
            </div>

            {/* Region Selector */}
            <select
              value={filterRegion}
              onChange={(e) => setFilterRegion(e.target.value)}
              className="px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-medium text-slate-700 focus:outline-none"
            >
              <option value="all">All States</option>
              <option value="meghalaya">Meghalaya</option>
              <option value="arunachal pradesh">Arunachal Pradesh</option>
              <option value="assam">Assam</option>
              <option value="sikkim">Sikkim</option>
              <option value="nagaland / manipur">Nagaland / Manipur</option>
            </select>

            {/* Status Filter */}
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-medium text-slate-700 focus:outline-none"
            >
              <option value="all">All Status</option>
              <option value="safe">Safe Only</option>
              <option value="caution">Caution Only</option>
              <option value="danger">Danger Only</option>
            </select>
          </div>
        </div>

        {/* Table Content */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 font-semibold uppercase tracking-wider text-[10px] border-b border-slate-200">
              <tr>
                <th className="py-3 px-4">Group ID / Name</th>
                <th className="py-3 px-4">Destination & State</th>
                <th className="py-3 px-4">Leader</th>
                <th className="py-3 px-4">Members</th>
                <th className="py-3 px-4">Safety Index</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {filteredGroups.map((grp) => (
                <tr key={grp.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="py-3 px-4">
                    <div className="font-bold text-slate-900">{grp.name}</div>
                    <span className="font-mono text-[10px] text-slate-400">{grp.id}</span>
                  </td>
                  <td className="py-3 px-4">
                    <div className="font-medium text-slate-800">{grp.destination}</div>
                    <span className="text-slate-400 text-[10px]">{grp.region}</span>
                  </td>
                  <td className="py-3 px-4 font-medium text-slate-800">
                    {grp.leaderName}
                  </td>
                  <td className="py-3 px-4">
                    <span className="inline-flex items-center gap-1 font-semibold text-slate-700">
                      <Users className="w-3.5 h-3.5 text-slate-400" />
                      {grp.memberIds.length} Pax
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-slate-900">{grp.safetyScore}%</span>
                      <div className="w-16 bg-slate-100 rounded-full h-1.5 overflow-hidden">
                        <div
                          className={`h-full rounded-full ${
                            grp.safetyScore >= 80
                              ? 'bg-emerald-500'
                              : grp.safetyScore >= 50
                              ? 'bg-amber-500'
                              : 'bg-rose-500'
                          }`}
                          style={{ width: `${grp.safetyScore}%` }}
                        />
                      </div>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <StatusBadge status={grp.status} size="sm" pulse={grp.status === 'danger'} />
                  </td>
                  <td className="py-3 px-4 text-right">
                    <Link
                      to="/group"
                      className="inline-flex items-center gap-1 font-semibold text-brand-600 hover:text-brand-800"
                    >
                      <span>Telemetry</span>
                      <ExternalLink className="w-3 h-3" />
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
