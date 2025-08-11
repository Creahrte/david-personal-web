import React from 'react';

/**
 * Base card container. Applies rounding, border and backdrop blur. Extra
 * styles can be passed via `className`.
 */
export function Card({ className = '', children, ...props }) {
  return (
    <div
      className={`rounded-2xl border border-white/10 bg-white/5 backdrop-blur ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}

/**
 * Header section of the card. Adds padding to top of card contents.
 */
export function CardHeader({ className = '', children }) {
  return <div className={`px-6 pt-6 ${className}`}>{children}</div>;
}

/**
 * Title component for cards. Applies font size and weight.
 */
export function CardTitle({ className = '', children }) {
  return <h3 className={`text-xl font-semibold ${className}`}>{children}</h3>;
}

/**
 * Body/content wrapper for cards. Adds bottom padding.
 */
export function CardContent({ className = '', children }) {
  return <div className={`px-6 pb-6 ${className}`}>{children}</div>;
}

export default Card;