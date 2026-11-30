import React from 'react';

export function Checkbox({ label, description, className = '', ...rest }) {
  return (
    <label className={['jp-check', className].filter(Boolean).join(' ')}>
      <input type="checkbox" {...rest} />
      <span className="jp-box">
        <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2.5 6.2l2.3 2.3L9.5 3.8" /></svg>
      </span>
      <span className="jp-check-label">{label}{description && <span className="jp-check-desc">{description}</span>}</span>
    </label>
  );
}
