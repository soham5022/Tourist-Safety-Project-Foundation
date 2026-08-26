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
          bg: 'bg-emerald-50 text-emerald-800 border-emerald-200 ring-emerald-500/20',
          dot: 'bg-emerald-500',
          defaultLabel: 'Safe',
          icon: ShieldCheck,
        };
      case 'caution':
        return {
          bg: 'bg-amber-50 text-amber-900 border-amber-200 ring-amber-500/20',
          dot: 'bg-amber-500',
          defaultLabel: 'Caution',
          icon: AlertTriangle,
        };
      case 'danger':
        return {
          bg: 'bg-rose-50 text-rose-900 border-rose-200 ring-rose-500/20',
          dot: 'bg-rose-500',
          defaultLabel: 'Danger / SOS',
          icon: AlertOctagon,
        };
      case 'info':
      default:
        return {
          bg: 'bg-sky-50 text-sky-800 border-sky-200 ring-sky-500/20',
          dot: 'bg-sky-500',
          defaultLabel: 'Info',
          icon: Info,
        };
    }
  };

  const config = getStatusConfig();
  const Icon = config.icon;
  const displayLabel = label || config.defaultLabel;

  const sizeClasses = {
    sm: 'text-xs px-2 py-0.5 gap-1',
    md: 'text-xs px-2.5 py-1 gap-1.5 font-medium',
    lg: 'text-sm px-3 py-1.5 gap-2 font-medium',
  };

  const iconSizes = {
    sm: 'w-3 h-3',
    md: 'w-3.5 h-3.5',
    lg: 'w-4 h-4',
  };

  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border shadow-sm transition-all',
        config.bg,
        sizeClasses[size],
        pulse && status === 'danger' && 'animate-pulse ring-2 ring-rose-400',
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
