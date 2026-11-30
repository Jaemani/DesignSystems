import React from 'react';

export function Card({ variant = 'solid', pad = false, interactive = false, title, action, children, className = '', ...rest }) {
  return (
    <div
      className={['jp-card', className].filter(Boolean).join(' ')}
      data-variant={variant}
      data-pad={pad || undefined}
      data-interactive={interactive || undefined}
      {...rest}
    >
      {title && (
        <div className="jp-card-head">
          <span className="jp-card-title">{title}</span>
          {action && <span style={{ marginLeft: 'auto', display: 'flex', gap: 'var(--space-1)' }}>{action}</span>}
        </div>
      )}
      {title ? <div className="jp-card-body">{children}</div> : children}
    </div>
  );
}
