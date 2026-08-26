import React from 'react';
import { cn } from '../../lib/utils';
import type { LucideIcon } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: LucideIcon;
  variant?: 'default' | 'safe' | 'caution' | 'danger' | 'brand';
  trend?: {
    value: string;
    isPositive?: boolean;
  };
  className?: string;
  onClick?: () => void;
}

export const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  subtitle,
  icon: Icon,
  variant = 'default',
  trend,
  className,
  onClick,
}) => {
  const getVariantStyles = () => {
    switch (variant) {
      case 'safe':
        return {
          bg: 'bg-emerald-50/50',
          border: 'border-emerald-200',
          iconBg: 'bg-emerald-100 text-emerald-700',
          valueColor: 'text-emerald-900',
        };
      case 'caution':
        return {
          bg: 'bg-amber-50/50',
          border: 'border-amber-200',
          iconBg: 'bg-amber-100 text-amber-800',
          valueColor: 'text-amber-900',
        };
      case 'danger':
        return {
          bg: 'bg-rose-50/60',
          border: 'border-rose-300',
          iconBg: 'bg-rose-100 text-rose-700',
          valueColor: 'text-rose-900',
        };
      case 'brand':
        return {
          bg: 'bg-sky-50/50',
          border: 'border-sky-200',
          iconBg: 'bg-sky-100 text-sky-700',
          valueColor: 'text-sky-900',
        };
      case 'default':
      default:
        return {
          bg: 'bg-white',
          border: 'border-slate-200',
          iconBg: 'bg-slate-100 text-slate-700',
          valueColor: 'text-slate-900',
        };
    }
  };

  const styles = getVariantStyles();

  return (
    <div
      onClick={onClick}
      className={cn(
        'rounded-xl border p-5 shadow-subtle transition-all duration-200',
        styles.bg,
        styles.border,
        onClick && 'cursor-pointer hover:shadow-card hover:-translate-y-0.5',
        className
      )}
    >
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
          {title}
        </span>
        <div className={cn('p-2.5 rounded-lg shrink-0', styles.iconBg)}>
          <Icon className="w-5 h-5" />
        </div>
      </div>

      <div className="mt-3 flex items-baseline justify-between gap-2">
        <div className={cn('text-3xl font-extrabold tracking-tight', styles.valueColor)}>
          {value}
        </div>
        {trend && (
          <span
            className={cn(
              'text-xs font-semibold px-1.5 py-0.5 rounded',
              trend.isPositive ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-600'
            )}
          >
            {trend.value}
          </span>
        )}
      </div>

      {subtitle && (
        <p className="mt-1.5 text-xs text-slate-500 font-normal leading-tight">
          {subtitle}
        </p>
      )}
    </div>
  );
};
