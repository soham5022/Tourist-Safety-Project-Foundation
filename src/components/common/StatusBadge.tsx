import React from 'react';
import { cn } from '../../lib/utils';
import type { SafetyStatus, AlertSeverity } from '../../types';
import { ShieldCheck, AlertTriangle, AlertOctagon, Info } from 'lucide-react';

interface StatusBadgeProps {
  status: SafetyStatus | AlertSeverity;
  label?: string;
  size?: 'sm' | 'md' | 'lg';
  showIcon?: boolean;
  className?: string;
  pulse?: boolean;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({
  status,
  label,
  size = 'md',
  showIcon = true,
  className,
  pulse = false,
}) => {
  const getStatusConfig = () => {
    switch (status) {
      case 'safe':
        return {
          bg: 'bg-emerald-50 text-emerald-800 border-emerald-300',
          dot: 'bg-emerald-600',
          defaultLabel: 'Safe',
          icon: ShieldCheck,
        };
      case 'caution':
        return {
          bg: 'bg-amber-50 text-amber-900 border-amber-300',
          dot: 'bg-amber-600',
          defaultLabel: 'Caution',
          icon: AlertTriangle,
        };
      case 'danger':
        return {
          bg: 'bg-rose-50 text-rose-900 border-rose-300',
          dot: 'bg-rose-600',
          defaultLabel: 'Critical / SOS',
          icon: AlertOctagon,
        };
      case 'info':
      default:
        return {
          bg: 'bg-slate-100 text-slate-800 border-slate-300',
          dot: 'bg-slate-600',
          defaultLabel: 'Info',
          icon: Info,
        };
    }
  };

  const config = getStatusConfig();
  const Icon = config.icon;
  const displayLabel = label || config.defaultLabel;

  const sizeClasses = {
    sm: 'text-[10px] px-1.5 py-0.5 gap-1 font-mono uppercase font-bold',
    md: 'text-xs px-2 py-0.5 gap-1.5 font-semibold',
    lg: 'text-xs px-2.5 py-1 gap-2 font-bold',
  };

  const iconSizes = {
    sm: 'w-3 h-3',
    md: 'w-3.5 h-3.5',
    lg: 'w-4 h-4',
  };

  return (
    <span
      className={cn(
        'inline-flex items-center rounded border transition-colors',
        config.bg,
        sizeClasses[size],
        pulse && status === 'danger' && 'animate-pulse ring-1 ring-rose-400',
        className
      )}
    >
      {pulse && (
        <span className="relative flex h-2 w-2">
          <span
            className={cn(
              'animate-ping absolute inline-flex h-full w-full rounded-full opacity-75',
              config.dot
            )}
          />
          <span className={cn('relative inline-flex rounded-full h-2 w-2', config.dot)} />
        </span>
      )}
      {!pulse && showIcon && <Icon className={iconSizes[size]} />}
      <span>{displayLabel}</span>
    </span>
  );
};
