import React from 'react';

export function Field({ label, hint, error, htmlFor, children, className = '', ...rest }) {
  return (
    <div className={['jp-field', className].filter(Boolean).join(' ')} {...rest}>
      {label && <label className="jp-field-label" htmlFor={htmlFor}>{label}</label>}
      {children}
      {error ? <span className="jp-field-error">{error}</span> : hint ? <span className="jp-field-hint">{hint}</span> : null}
    </div>
  );
}
