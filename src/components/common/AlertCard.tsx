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
    if (isResolved) return 'border-slate-300 bg-slate-50/70 text-slate-700';
    if (alert.severity === 'danger') return 'border-rose-400 bg-rose-50/50';
    if (alert.severity === 'caution') return 'border-amber-400 bg-amber-50/40';
    return 'border-slate-300 bg-white';
  };

  if (compact) {
    return (
      <div
        className={cn(
          'p-3 rounded border text-xs space-y-1',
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
        <div className="mt-1 flex items-center justify-between text-[11px] text-slate-500 font-mono">
          <span>{alert.touristName || alert.groupName || 'System'}</span>
          <span>{formatTimeAgo(alert.timestamp)}</span>
        </div>
      </div>
    );
  }

  return (
    <div
      className={cn(
        'rounded border p-4 shadow-xs space-y-3',
        getBorderColor(),
        className
      )}
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2.5 border-b border-slate-200">
        <div className="flex items-center gap-2.5">
          <div
            className={cn(
              'p-1.5 rounded',
              alert.severity === 'danger'
                ? 'bg-rose-100 text-rose-800'
                : alert.severity === 'caution'
                ? 'bg-amber-100 text-amber-900'
                : 'bg-slate-100 text-slate-700'
            )}
          >
            <Icon className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono font-bold text-slate-500 uppercase">
                {alert.id}
              </span>
              <span className="text-slate-300">•</span>
              <span className="text-[11px] font-bold text-slate-800 uppercase">
                {alert.type.replace(/_/g, ' ')}
              </span>
              {alert.isOfflineQueued && (
                <span className="inline-flex items-center gap-1 text-[9px] font-bold uppercase font-mono px-1.5 py-0.2 rounded bg-amber-100 text-amber-900 border border-amber-300">
                  <Layers className="w-2.5 h-2.5" />
                  Offline Event
                </span>
              )}
            </div>
            <h4 className="font-bold text-slate-900 text-xs mt-0.5">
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

      <p className="text-xs text-slate-700 leading-relaxed font-medium">
        {alert.message}
      </p>

      <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-200 text-xs text-slate-500">
        <div className="flex items-center gap-3 font-mono text-[11px]">
          <span className="flex items-center gap-1">
            <MapPin className="w-3 h-3 text-slate-400" />
            <span>{alert.location.latitude.toFixed(6)}, {alert.location.longitude.toFixed(6)}</span>
          </span>
          <span className="flex items-center gap-1">
            <Clock className="w-3 h-3 text-slate-400" />
            <span>{new Date(alert.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
          </span>
        </div>

        {!isResolved && onResolve && (
          <button
            type="button"
            onClick={() => onResolve(alert.id)}
            className="px-3 py-1 bg-slate-900 hover:bg-slate-800 text-white rounded text-xs font-semibold flex items-center gap-1 transition-colors cursor-pointer"
          >
            <CheckCheck className="w-3 h-3" />
            <span>Acknowledge & Resolve</span>
          </button>
        )}
      </div>
    </div>
  );
};
