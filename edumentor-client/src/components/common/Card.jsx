import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../utils/cn';

export const Card = ({
  children,
  className,
  hoverable = true,
  glow = false,
  gradientBorder = false,
  onClick,
  ...props
}) => {
  const content = (
    <div
      onClick={onClick}
      className={cn(
        'glass-card rounded-2xl p-6 relative overflow-hidden transition-all duration-300',
        hoverable && 'glass-card-hover cursor-pointer',
        glow && 'glow-blue',
        className
      )}
      {...props}
    >
      {/* Background ambient light element */}
      <div className="absolute -top-24 -right-24 w-48 h-48 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="relative z-10">{children}</div>
    </div>
  );

  if (gradientBorder) {
    return (
      <div className="gradient-border">
        <div className="gradient-border-inner">{content}</div>
      </div>
    );
  }

  return content;
};
