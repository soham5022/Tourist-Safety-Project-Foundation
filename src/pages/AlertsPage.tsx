import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { PageHeader } from '../components/common/PageHeader';
import { AlertCard } from '../components/common/AlertCard';
import { StatusBadge } from '../components/common/StatusBadge';
import { 
  ShieldAlert, 
  Filter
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
    <div className="space-y-4 max-w-5xl mx-auto pb-8">
      {/* Page Header */}
      <PageHeader
        title="Safety Alerts & Incidents Queue"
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
              type="button"
              onClick={() => triggerSOS('TEST SOS: Triggered from Alerts Center')}
              className="px-3 py-1.5 bg-rose-700 hover:bg-rose-800 text-white rounded text-xs font-bold flex items-center gap-1.5 transition-colors shadow-xs cursor-pointer"
            >
              <ShieldAlert className="w-3.5 h-3.5" />
              <span>Broadcast Test SOS</span>
            </button>
          </div>
        }
      />

      {/* Summary KPI Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
        <div className="bg-white rounded border border-slate-300 p-3 space-y-1">
          <span className="text-[10px] font-mono font-bold uppercase text-slate-500 block">Total Alerts</span>
          <span className="text-xl font-bold font-mono text-slate-900 block">{alerts.length}</span>
          <span className="text-[10px] text-slate-500">All registered incidents</span>
        </div>

        <div className="bg-white rounded border border-slate-300 p-3 space-y-1">
          <span className="text-[10px] font-mono font-bold uppercase text-rose-700 block">Critical / SOS</span>
          <span className="text-xl font-bold font-mono text-rose-700 block">{criticalCount}</span>
          <span className="text-[10px] text-rose-700">Immediate attention</span>
        </div>

        <div className="bg-white rounded border border-slate-300 p-3 space-y-1">
          <span className="text-[10px] font-mono font-bold uppercase text-amber-700 block">Separation / Caution</span>
          <span className="text-xl font-bold font-mono text-amber-700 block">
            {alerts.filter(a => a.severity === 'caution' && a.status === 'active').length}
          </span>
          <span className="text-[10px] text-amber-700">Proximity advisory</span>
        </div>

        <div className="bg-white rounded border border-slate-300 p-3 space-y-1">
          <span className="text-[10px] font-mono font-bold uppercase text-emerald-700 block">Resolved Incidents</span>
          <span className="text-xl font-bold font-mono text-emerald-700 block">{resolvedCount}</span>
          <span className="text-[10px] text-emerald-700">Verified & closed</span>
        </div>
      </div>

      {/* Filter Tabs Bar (Task 12 Requirement: All, Critical, High, Medium, Resolved) */}
      <div className="bg-white rounded border border-slate-300 p-2.5 shadow-xs flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-1.5 text-slate-600 pl-1 font-semibold">
          <Filter className="w-3.5 h-3.5 text-slate-400" />
          <span>Filter Incidents:</span>
        </div>

        <div className="flex flex-wrap items-center gap-1">
          <button
            type="button"
            onClick={() => setFilter('all')}
            className={`px-2.5 py-1 rounded text-xs font-semibold transition-colors cursor-pointer ${
              filter === 'all'
                ? 'bg-slate-900 text-white font-bold'
                : 'bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200'
            }`}
          >
            All ({alerts.length})
          </button>

          <button
            type="button"
            onClick={() => setFilter('critical')}
            className={`px-2.5 py-1 rounded text-xs font-semibold transition-colors cursor-pointer ${
              filter === 'critical'
                ? 'bg-rose-700 text-white font-bold'
                : 'bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200'
            }`}
          >
            SOS & Restricted ({alerts.filter(a => a.severity === 'danger' && (a.type === 'restricted_zone_entered' || a.type === 'sos')).length})
          </button>

          <button
            type="button"
            onClick={() => setFilter('high')}
            className={`px-2.5 py-1 rounded text-xs font-semibold transition-colors cursor-pointer ${
              filter === 'high'
                ? 'bg-rose-700 text-white font-bold'
                : 'bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200'
            }`}
          >
            High Risk Zones ({alerts.filter(a => a.severity === 'danger' && a.type === 'high_risk_zone_entered').length})
          </button>

          <button
            type="button"
            onClick={() => setFilter('medium')}
            className={`px-2.5 py-1 rounded text-xs font-semibold transition-colors cursor-pointer ${
              filter === 'medium'
                ? 'bg-amber-700 text-white font-bold'
                : 'bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200'
            }`}
          >
            Caution & Separation ({alerts.filter(a => a.severity === 'caution').length})
          </button>

          <button
            type="button"
            onClick={() => setFilter('resolved')}
            className={`px-2.5 py-1 rounded text-xs font-semibold transition-colors cursor-pointer ${
              filter === 'resolved'
                ? 'bg-emerald-700 text-white font-bold'
                : 'bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200'
            }`}
          >
            Resolved ({resolvedCount})
          </button>
        </div>
      </div>

      {/* Incidents List */}
      <div className="space-y-2.5">
        {filteredAlerts.length === 0 ? (
          <div className="p-8 bg-white border border-slate-300 rounded text-center text-xs text-slate-500 font-mono">
            No incidents found matching this filter criteria.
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
