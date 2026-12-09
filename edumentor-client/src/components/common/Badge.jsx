import React from 'react';
import { cn } from '../../utils/cn';

export const Badge = ({ children, variant = 'primary', className }) => {
  const variants = {
    primary: 'bg-blue-500/15 text-blue-400 border-blue-500/30',
    secondary: 'bg-purple-500/15 text-purple-400 border-purple-500/30',
    accent: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
    warning: 'bg-amber-500/15 text-amber-400 border-amber-500/30',
    danger: 'bg-red-500/15 text-red-400 border-red-500/30',
    slate: 'bg-slate-700/40 text-slate-300 border-slate-600/40',
  };

  return (
    <span
      className={cn(
        'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border backdrop-blur-md',
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
};
