import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { authorityService } from '../../services/authorityService';
import { StatusBadge } from '../../components/common/StatusBadge';
import { 
  Search, 
  ArrowRight, 
  Clock, 
  MapPin, 
  Layers, 
  CheckCircle2
} from 'lucide-react';
import type { Alert } from '../../types';

export const AuthorityAlertsPage: React.FC = () => {
  const [filterType, setFilterType] = useState<string>('ALL');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState<'newest' | 'severity'>('newest');

  const alerts = authorityService.getAlerts();

  const filteredAlerts = alerts.filter((alert) => {
    const matchesSearch = 
      (alert.touristName || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      (alert.groupId || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      alert.message.toLowerCase().includes(searchTerm.toLowerCase());

    if (!matchesSearch) return false;

    if (filterType === 'ALL') return true;
    if (filterType === 'PANIC') return alert.type === 'sos' || alert.type === 'panic_offline';
    if (filterType === 'HIGH_RISK') return alert.type === 'high_risk_zone_entered' || alert.severity === 'danger';
    if (filterType === 'SEPARATION') return alert.type === 'member_separated';
    if (filterType === 'GEOFENCE') return alert.type.includes('zone');
    if (filterType === 'ASSISTANCE') return alert.type === 'assistance_requested';
    if (filterType === 'RESOLVED') return alert.authorityStatus === 'resolved' || alert.status === 'resolved';

    return true;
  });

  // Sorting
  const sortedAlerts = [...filteredAlerts].sort((a, b) => {
    if (sortBy === 'severity') {
      const weight = { danger: 3, caution: 2, info: 1 };
      return weight[b.severity] - weight[a.severity];
    }
    return new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime();
  });

  const getStatusBadge = (status: Alert['authorityStatus']) => {
    switch (status) {
      case 'new':
        return <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase bg-rose-600 text-white animate-pulse">NEW</span>;
      case 'acknowledged':
        return <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase bg-amber-500 text-slate-900 font-bold">ACKNOWLEDGED</span>;
      case 'responding':
        return <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase bg-sky-500 text-white">RESPONDING</span>;
      case 'resolved':
        return <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase bg-emerald-600 text-white">RESOLVED</span>;
      default:
        return <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase bg-rose-600 text-white">NEW</span>;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
              INCIDENT & ALERT MANAGEMENT
            </h1>
            <span className="text-[10px] font-mono font-bold bg-rose-950 text-rose-300 border border-rose-800 px-2 py-0.5 rounded">
              SEOC INCIDENT DESK
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-0.5">
            Active safety violations, panic alerts, and geofence breaches across registered tourist corridors.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as 'newest' | 'severity')}
            aria-label="Sort alerts by criteria"
            className="px-3 py-1.5 bg-slate-900 border border-slate-800 rounded-xl text-xs font-bold text-slate-300 focus:outline-hidden focus:border-rose-500"
          >
            <option value="newest">Sort: Newest First</option>
            <option value="severity">Sort: Highest Severity</option>
          </select>
        </div>
      </div>

      {/* Filter Tabs (Task 13) */}
      <div className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-900 border border-slate-800 rounded-xl text-xs font-bold">
        {[
          { id: 'ALL', label: 'ALL' },
          { id: 'PANIC', label: '🆘 PANIC' },
          { id: 'HIGH_RISK', label: '🔴 HIGH RISK' },
          { id: 'SEPARATION', label: '🟡 SEPARATION' },
          { id: 'GEOFENCE', label: '🟠 GEOFENCE' },
          { id: 'ASSISTANCE', label: '💬 ASSISTANCE' },
          { id: 'RESOLVED', label: '🟢 RESOLVED' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setFilterType(tab.id)}
            className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
              filterType === tab.id
                ? 'bg-rose-600 text-white'
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Search Input */}
      <div className="relative">
        <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Filter alerts by Tourist Name (Kabir Shah), Group (NER-1024), or Keyword..."
          className="w-full pl-10 pr-4 py-2.5 bg-slate-900 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-hidden focus:border-rose-500"
        />
      </div>

      {/* Alerts Stream List */}
      <div className="space-y-3">
        {sortedAlerts.length === 0 ? (
          <div className="p-12 text-center bg-slate-900 border border-slate-800 rounded-2xl space-y-2">
            <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto" />
            <h4 className="font-bold text-sm text-white">No Incidents Found</h4>
            <p className="text-xs text-slate-400">All tourist corridors are currently operating nominally.</p>
          </div>
        ) : (
          sortedAlerts.map((alert) => {
            const isPanic = alert.type === 'sos' || alert.type === 'panic_offline';
            const isResolved = alert.authorityStatus === 'resolved' || alert.status === 'resolved';

            return (
              <div
                key={alert.id}
                className={`p-4 sm:p-5 rounded-2xl border transition-all space-y-3 ${
                  isResolved
                    ? 'bg-slate-900/60 border-slate-800 opacity-75'
                    : isPanic
                    ? 'bg-rose-950/30 border-rose-600 shadow-lg shadow-rose-950/40'
                    : alert.severity === 'danger'
                    ? 'bg-slate-900 border-rose-800'
                    : 'bg-slate-900 border-slate-800'
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2.5 border-b border-slate-800/80">
                  <div className="flex items-center gap-2.5 flex-wrap">
                    <span className="font-mono text-xs font-bold text-slate-400">
                      {alert.id}
                    </span>
                    <span className="text-slate-600">•</span>
                    <span className={`text-xs font-extrabold uppercase ${
                      isPanic ? 'text-rose-400' : 'text-slate-200'
                    }`}>
                      {isPanic ? '🆘 EMERGENCY PANIC' : alert.type.replace(/_/g, ' ')}
                    </span>
                    {alert.isSyncedFromOffline && (
                      <span className="inline-flex items-center gap-1 text-[9px] font-bold uppercase font-mono px-2 py-0.5 rounded bg-amber-950 text-amber-300 border border-amber-800">
                        <Layers className="w-2.5 h-2.5" />
                        📶 Offline Event
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    {getStatusBadge(alert.authorityStatus || 'new')}
                    <StatusBadge status={alert.severity} size="sm" />
                  </div>
                </div>

                <p className="text-slate-200 text-xs sm:text-sm leading-relaxed font-medium">
                  {alert.message}
                </p>

                {alert.recommendedAction && (
                  <div className="p-2.5 bg-slate-850 rounded-xl border border-slate-800 text-xs text-slate-300">
                    <strong className="text-rose-400">Recommended Operational Action: </strong>
                    <span>{alert.recommendedAction}</span>
                  </div>
                )}

                <div className="pt-2 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-400">
                  <div className="flex flex-wrap items-center gap-4">
                    <span>Group: <strong className="text-slate-200">{alert.groupId || 'NER-1024'}</strong></span>
                    <span>Tourist: <strong className="text-slate-200">{alert.touristName || 'Kabir Shah'}</strong></span>
                    {alert.location?.placeName && (
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-slate-500" />
                        <span className="truncate max-w-xs">{alert.location.placeName}</span>
                      </span>
                    )}
                    <span className="flex items-center gap-1 font-mono text-[11px]">
                      <Clock className="w-3.5 h-3.5 text-slate-500" />
                      <span>{new Date(alert.timestamp).toLocaleTimeString()}</span>
                    </span>
                  </div>

                  <Link
                    to={`/authority/alerts/${alert.id}`}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all inline-flex items-center gap-1.5 cursor-pointer shadow-xs ${
                      isPanic && !isResolved
                        ? 'bg-rose-600 hover:bg-rose-500 text-white'
                        : 'bg-slate-800 hover:bg-slate-750 text-slate-200 border border-slate-700'
                    }`}
                  >
                    <span>{isPanic && !isResolved ? 'RESPOND NOW' : 'Open Incident Room'}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
