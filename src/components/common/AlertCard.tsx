import React from 'react';
import { cn, formatTimeAgo } from '../../lib/utils';
import { StatusBadge } from './StatusBadge';
import type { Alert } from '../../types';
import { 
  AlertTriangle, 
  MapPin, 
  Clock, 
  ShieldAlert, 
  CloudRain, 
  Radio, 
  User, 
  CheckCheck,
  Layers
} from 'lucide-react';

interface AlertCardProps {
  alert: Alert;
  onResolve?: (alertId: string) => void;
  className?: string;
  compact?: boolean;
}

export const AlertCard: React.FC<AlertCardProps> = ({
  alert,
  onResolve,
  className,
  compact = false,
}) => {
  const getAlertIcon = (type: Alert['type']) => {
    switch (type) {
      case 'sos':
      case 'panic_offline':
        return ShieldAlert;
      case 'geofence_breach':
      case 'high_risk_zone_entered':
      case 'restricted_zone_entered':
        return AlertTriangle;
      case 'weather':
        return CloudRain;
      case 'member_separated':
        return AlertTriangle;
      case 'offline_timeout':
      case 'inactivity':
      case 'route_deviation':
      default:
        return Radio;
    }
  };

  const Icon = getAlertIcon(alert.type);
  const isResolved = alert.status === 'resolved';

  const getBorderColor = () => {
    if (isResolved) return 'border-slate-200 bg-slate-50/60 opacity-80';
    if (alert.severity === 'danger') return 'border-rose-300 bg-rose-50/40';
    if (alert.severity === 'caution') return 'border-amber-300 bg-amber-50/30';
    return 'border-sky-300 bg-sky-50/30';
  };

  if (compact) {
    return (
      <div
        className={cn(
          'p-3 rounded-lg border transition-all text-sm',
          getBorderColor(),
          className
        )}
      >
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2">
            <Icon
              className={cn(
                'w-4 h-4 shrink-0',
                alert.severity === 'danger' ? 'text-rose-600' : 'text-amber-600'
              )}
            />
            <span className="font-semibold text-slate-900 line-clamp-1">{alert.message}</span>
          </div>
          <StatusBadge status={alert.severity} size="sm" pulse={!isResolved && alert.severity === 'danger'} />
        </div>
        <div className="mt-2 flex items-center justify-between text-xs text-slate-500">
          <span>{alert.touristName || alert.groupName || 'System'}</span>
          <span>{formatTimeAgo(alert.timestamp)}</span>
        </div>
      </div>
    );
  }

  return (
    <div
      className={cn(
        'rounded-xl border p-4 sm:p-5 shadow-subtle transition-all',
        getBorderColor(),
        className
      )}
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-200/70">
        <div className="flex items-center gap-2.5">
          <div
            className={cn(
              'p-2 rounded-lg',
              alert.severity === 'danger'
                ? 'bg-rose-100 text-rose-700'
                : alert.severity === 'caution'
                ? 'bg-amber-100 text-amber-800'
                : 'bg-sky-100 text-sky-700'
            )}
          >
            <Icon className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-semibold text-slate-500 uppercase tracking-wider">
                {alert.id}
              </span>
              <span className="text-xs text-slate-400">•</span>
              <span className="text-xs font-medium text-slate-600 uppercase tracking-wide">
                {alert.type.replace(/_/g, ' ')}
              </span>
              {alert.isOfflineQueued && (
                <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase font-mono px-1.5 py-0.2 rounded bg-amber-100 text-amber-900 border border-amber-300">
                  <Layers className="w-2.5 h-2.5" />
                  Stored in Offline Queue
                </span>
              )}
            </div>
            <h4 className="font-semibold text-slate-900 text-sm mt-0.5">
              {alert.groupName || alert.touristName || 'Incident Notification'}
            </h4>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <StatusBadge
            status={alert.severity}
            label={isResolved ? 'Resolved' : undefined}
            size="md"
            pulse={!isResolved && alert.severity === 'danger'}
          />
        </div>
      </div>

      <div className="py-3 text-sm text-slate-800 leading-relaxed font-normal">
        {alert.message}
      </div>

      {alert.actionNotes && (
        <div className="mb-3 p-2.5 bg-white/80 rounded-lg border border-slate-200/80 text-xs text-slate-700">
          <span className="font-semibold text-slate-900">Response Action: </span>
          {alert.actionNotes}
        </div>
      )}

      <div className="pt-3 border-t border-slate-200/60 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500">
        <div className="flex flex-wrap items-center gap-4">
          {alert.touristName && (
            <div className="flex items-center gap-1">
              <User className="w-3.5 h-3.5 text-slate-400" />
              <span>{alert.touristName}</span>
            </div>
          )}
          {alert.location?.placeName && (
            <div className="flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-slate-400" />
              <span className="line-clamp-1">{alert.location.placeName}</span>
            </div>
          )}
          <div className="flex items-center gap-1">
            <Clock className="w-3.5 h-3.5 text-slate-400" />
            <span>{formatTimeAgo(alert.timestamp)}</span>
          </div>
        </div>

        {!isResolved && onResolve && (
          <button
            onClick={() => onResolve(alert.id)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 border border-emerald-300 rounded-lg transition-colors shadow-sm cursor-pointer"
          >
            <CheckCheck className="w-3.5 h-3.5" />
            <span>Acknowledge & Resolve</span>
          </button>
        )}
      </div>
    </div>
  );
};
