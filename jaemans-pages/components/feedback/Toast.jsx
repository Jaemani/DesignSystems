import React from 'react';

const ICONS = { neutral: 'info', success: 'circle-check', warning: 'triangle-alert', danger: 'circle-x' };

export function Toast({ tone = 'neutral', title, description, icon, action, onClose, className = '', ...rest }) {
  return (
    <div className={['jp-toast', className].filter(Boolean).join(' ')} data-tone={tone} role="status" {...rest}>
      <span className="jp-toast-icon" data-lucide-name={ICONS[tone]}>{icon}</span>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div className="jp-toast-title">{title}</div>
        {description && <div className="jp-toast-desc">{description}</div>}
      </div>
      {action}
      {onClose && (
        <button onClick={onClose} aria-label="Dismiss" style={{ border: 0, background: 'none', color: 'var(--text-muted)', cursor: 'pointer', padding: 0, marginTop: 1 }}>
          <svg viewBox="0 0 12 12" width="11" height="11" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M2 2l8 8M10 2l-8 8" /></svg>
        </button>
      )}
    </div>
  );
}
