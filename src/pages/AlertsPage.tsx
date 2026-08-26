import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { PageHeader } from '../components/common/PageHeader';
import { AlertCard } from '../components/common/AlertCard';
import { StatusBadge } from '../components/common/StatusBadge';
import { 
  ShieldAlert, 
  Filter, 
  CheckCircle2
} from 'lucide-react';

export const AlertsPage: React.FC = () => {
  const { alerts, resolveAlert, triggerSOS } = useApp();
  const [filter, setFilter] = useState<'all' | 'critical' | 'high' | 'medium' | 'resolved'>('all');

  // Filter alerts by selection
  const filteredAlerts = alerts.filter((alert) => {
    if (filter === 'all') return true;
    if (filter === 'resolved') return alert.status === 'resolved';
    if (filter === 'critical') return alert.severity === 'danger' && (alert.type === 'restricted_zone_entered' || alert.type === 'sos');
    if (filter === 'high') return alert.severity === 'danger' && alert.type === 'high_risk_zone_entered';
    if (filter === 'medium') return alert.severity === 'caution';
    return true;
  });

  const activeCount = alerts.filter(a => a.status === 'active').length;
  const criticalCount = alerts.filter(a => a.severity === 'danger' && a.status === 'active').length;
  const resolvedCount = alerts.filter(a => a.status === 'resolved').length;

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Page Header */}
      <PageHeader
        title="Safety Alert Center"
        subtitle="Real-time geo-fence breaches, relative group separations, and emergency broadcasts across the North-East Region."
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Alerts Desk' },
        ]}
        badge={
          <StatusBadge 
            status={criticalCount > 0 ? 'danger' : activeCount > 0 ? 'caution' : 'safe'} 
            label={`${activeCount} ACTIVE ALERTS`}
            pulse={criticalCount > 0} 
          />
        }
        actions={
          <div className="flex items-center gap-2">
            <button
              onClick={() => triggerSOS('TEST SOS: Triggered from Alerts Center')}
              className="px-3.5 py-2 bg-rose-600 hover:bg-rose-500 text-white rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all shadow-xs cursor-pointer"
            >
              <ShieldAlert className="w-3.5 h-3.5" />
              <span>Broadcast Test SOS</span>
            </button>
          </div>
        }
      />

      {/* Summary KPI Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-subtle flex flex-col justify-between">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Total Alerts</span>
          <span className="text-2xl font-extrabold text-slate-900 mt-1">{alerts.length}</span>
          <span className="text-[10px] text-slate-500">All registered incidents</span>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-subtle flex flex-col justify-between">
          <span className="text-[10px] font-bold uppercase tracking-wider text-rose-500">Critical / High Risk</span>
          <span className="text-2xl font-extrabold text-rose-600 mt-1">{criticalCount}</span>
          <span className="text-[10px] text-rose-700">Immediate attention</span>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-subtle flex flex-col justify-between">
          <span className="text-[10px] font-bold uppercase tracking-wider text-amber-500">Separation / Caution</span>
          <span className="text-2xl font-extrabold text-amber-600 mt-1">
            {alerts.filter(a => a.severity === 'caution' && a.status === 'active').length}
          </span>
          <span className="text-[10px] text-amber-700">Proximity advisory</span>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-subtle flex flex-col justify-between">
          <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-500">Resolved Incidents</span>
          <span className="text-2xl font-extrabold text-emerald-600 mt-1">{resolvedCount}</span>
          <span className="text-[10px] text-emerald-700">Verified & closed</span>
        </div>
      </div>

      {/* Filter Tabs Bar (Task 12 Requirement: All, Critical, High, Medium, Resolved) */}
      <div className="bg-white rounded-2xl border border-slate-200 p-3 shadow-subtle flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-1.5 text-xs text-slate-500 pl-1">
          <Filter className="w-4 h-4 text-slate-400" />
          <span className="font-semibold">Filter Incident Feed:</span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            onClick={() => setFilter('all')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              filter === 'all'
                ? 'bg-slate-900 text-white shadow-xs'
                : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
            }`}
          >
            All ({alerts.length})
          </button>

          <button
            onClick={() => setFilter('critical')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer flex items-center gap-1 ${
              filter === 'critical'
                ? 'bg-rose-600 text-white shadow-xs'
                : 'bg-rose-50 hover:bg-rose-100 text-rose-800 border border-rose-200'
            }`}
          >
            <span>🔴 Critical</span>
          </button>

          <button
            onClick={() => setFilter('high')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer flex items-center gap-1 ${
              filter === 'high'
                ? 'bg-rose-600 text-white shadow-xs'
                : 'bg-rose-50 hover:bg-rose-100 text-rose-800'
            }`}
          >
            <span>🔴 High Risk</span>
          </button>

          <button
            onClick={() => setFilter('medium')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer flex items-center gap-1 ${
              filter === 'medium'
                ? 'bg-amber-600 text-white shadow-xs'
                : 'bg-amber-50 hover:bg-amber-100 text-amber-800'
            }`}
          >
            <span>🟡 Medium / Separation</span>
          </button>

          <button
            onClick={() => setFilter('resolved')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer flex items-center gap-1 ${
              filter === 'resolved'
                ? 'bg-emerald-600 text-white shadow-xs'
                : 'bg-emerald-50 hover:bg-emerald-100 text-emerald-800'
            }`}
          >
            <span>🟢 Resolved ({resolvedCount})</span>
          </button>
        </div>
      </div>

      {/* Feed of Alerts Sorted Newest First */}
      <div className="space-y-3">
        {filteredAlerts.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center space-y-2">
            <CheckCircle2 className="w-10 h-10 text-emerald-500 mx-auto" />
            <h4 className="font-bold text-sm text-slate-800">No Incidents in this category</h4>
            <p className="text-xs text-slate-400">All registered group corridors are within nominal thresholds.</p>
          </div>
        ) : (
          filteredAlerts.map((alert) => (
            <AlertCard
              key={alert.id}
              alert={alert}
              onResolve={resolveAlert}
            />
          ))
        )}
      </div>
    </div>
  );
};
