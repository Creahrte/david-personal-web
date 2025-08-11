import React from 'react';

/**
 * A simple button component used throughout the site. Supports two sizes and two
 * variants (default and outline). Additional classes can be passed via
 * `className` and any other props will be spread onto the underlying button.
 */
export function Button({
  size = 'default',
  variant = 'default',
  className = '',
  children,
  ...props
}) {
  const base =
    'inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none';
  const sizes = {
    default: 'h-10 px-4 py-2',
    lg: 'h-11 px-8',
  };
  const variants = {
    default: 'bg-slate-900 text-white hover:bg-slate-700',
    outline: 'border border-white/20 text-white hover:bg-white/10',
  };
  return (
    <button
      className={`${base} ${sizes[size] || ''} ${variants[variant] || ''} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

export default Button;