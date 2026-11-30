import React from 'react';

export function Badge({ tone = 'neutral', variant = 'solid', dot = false, children, className = '', ...rest }) {
  return (
    <span className={['jp-badge', className].filter(Boolean).join(' ')} data-tone={tone} data-variant={variant} {...rest}>
      {dot && <i className="jp-dot" />}
      {children}
    </span>
  );
}
