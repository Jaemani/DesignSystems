import React from 'react';

export function Radio({ label, description, className = '', ...rest }) {
  return (
    <label className={['jp-check', className].filter(Boolean).join(' ')}>
      <input type="radio" {...rest} />
      <span className="jp-box" data-shape="round"><span className="jp-radio-dot" /></span>
      <span className="jp-check-label">{label}{description && <span className="jp-check-desc">{description}</span>}</span>
    </label>
  );
}
