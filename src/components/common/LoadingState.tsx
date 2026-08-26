import React from 'react';
import { cn } from '../../lib/utils';
import { Loader2 } from 'lucide-react';

interface LoadingStateProps {
  label?: string;
  className?: string;
}

export const LoadingState: React.FC<LoadingStateProps> = ({
  label = 'Loading safety telemetry...',
  className,
}) => {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center p-12 text-center rounded-xl bg-white/50 border border-slate-100',
        className
      )}
    >
      <Loader2 className="w-8 h-8 animate-spin text-brand-600 mb-3" />
      <span className="text-sm font-medium text-slate-600">{label}</span>
    </div>
  );
};
