import React from 'react';

export function Tag({ selected = false, interactive = false, onRemove, children, className = '', ...rest }) {
  return (
    <span
      className={['jp-tag', className].filter(Boolean).join(' ')}
      data-selected={selected || undefined}
      data-interactive={interactive || Boolean(rest.onClick) || undefined}
      {...rest}
    >
      {children}
      {onRemove && (
        <button type="button" onClick={(e) => { e.stopPropagation(); onRemove(e); }} aria-label="Remove">
          <svg viewBox="0 0 12 12" width="9" height="9" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M2 2l8 8M10 2l-8 8" /></svg>
        </button>
      )}
    </span>
  );
}
