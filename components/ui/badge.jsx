import React from 'react';

/**
 * Simple badge component. Supports two variants: default (filled) and outline.
 * Use `className` to pass extra Tailwind classes.
 */
export function Badge({ variant = 'default', className = '', children }) {
  const base = 'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium';
  const variants = {
    default: 'bg-slate-100 text-slate-900',
    outline: 'border border-white/20 text-white/70',
  };
  return (
    <span className={`${base} ${variants[variant] || ''} ${className}`}>
      {children}
    </span>
  );
}

export default Badge;