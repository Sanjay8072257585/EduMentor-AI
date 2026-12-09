import React from 'react';
import { cn } from '../../utils/cn';

export const LoadingSpinner = ({ size = 'md', className }) => {
  const sizes = {
    sm: 'w-4 h-4 border-2',
    md: 'w-8 h-8 border-3',
    lg: 'w-12 h-12 border-4',
  };

  return (
    <div
      className={cn(
        'rounded-full border-blue-500/20 border-t-blue-500 animate-spin',
        sizes[size],
        className
      )}
    />
  );
};

export const SkeletonLoader = ({ className, count = 1 }) => {
  return (
    <div className="flex flex-col gap-2.5 w-full">
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className={cn(
            'h-6 bg-slate-800/60 rounded-xl animate-pulse border border-white/5',
            className
          )}
        />
      ))}
    </div>
  );
};

export const ProgressBar = ({ progress = 0, variant = 'primary', className, showLabel = true }) => {
  const gradients = {
    primary: 'from-blue-600 to-blue-400 shadow-blue-500/40',
    accent: 'from-emerald-600 to-teal-400 shadow-emerald-500/40',
    purple: 'from-purple-600 to-indigo-400 shadow-purple-500/40',
    warning: 'from-amber-600 to-yellow-400 shadow-amber-500/40',
  };

  return (
    <div className={cn('w-full flex flex-col gap-1.5', className)}>
      {showLabel && (
        <div className="flex justify-between items-center text-xs font-semibold text-slate-300">
          <span>Completion</span>
          <span className="text-blue-400">{Math.round(progress)}%</span>
        </div>
      )}
      <div className="w-full h-2.5 bg-slate-800/80 rounded-full overflow-hidden p-0.5 border border-white/10">
        <div
          className={cn(
            'h-full rounded-full bg-gradient-to-r transition-all duration-500 ease-out shadow-sm',
            gradients[variant]
          )}
          style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
        />
      </div>
    </div>
  );
};
