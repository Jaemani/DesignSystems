import React from 'react';

export function Button({ variant = 'secondary', size = 'md', full = false, loading = false, iconLeft, iconRight, children, className = '', ...rest }) {
  return (
    <button
      className={['jp-btn', className].filter(Boolean).join(' ')}
      data-variant={variant}
      data-size={size}
      data-full={full || undefined}
      disabled={rest.disabled || loading}
      {...rest}
    >
      {loading ? <span className="jp-btn-spinner" aria-hidden="true" /> : iconLeft}
      {children}
      {iconRight}
    </button>
  );
}
