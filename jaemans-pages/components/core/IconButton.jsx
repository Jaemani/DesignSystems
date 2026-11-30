import React from 'react';

export function IconButton({ label, size = 'md', variant = 'ghost', active = false, children, className = '', ...rest }) {
  return (
    <button
      className={['jp-iconbtn', className].filter(Boolean).join(' ')}
      data-size={size}
      data-variant={variant}
      data-active={active || undefined}
      aria-label={label}
      title={label}
      {...rest}
    >
      {children}
    </button>
  );
}
