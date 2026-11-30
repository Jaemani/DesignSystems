import React from 'react';

export function Switch({ label, className = '', ...rest }) {
  return (
    <label className={['jp-switch', className].filter(Boolean).join(' ')}>
      <input type="checkbox" role="switch" {...rest} />
      <span className="jp-track"><span className="jp-thumb" /></span>
      {label && <span>{label}</span>}
    </label>
  );
}
