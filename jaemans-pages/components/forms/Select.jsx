import React from 'react';

export function Select({ options = [], size = 'md', invalid = false, className = '', ...rest }) {
  return (
    <span className={['jp-select', className].filter(Boolean).join(' ')}>
      <select className="jp-input" data-size={size} data-invalid={invalid || undefined} {...rest}>
        {options.map((o) => {
          const opt = typeof o === 'string' ? { value: o, label: o } : o;
          return <option key={opt.value} value={opt.value}>{opt.label}</option>;
        })}
      </select>
      <span className="jp-select-caret">
        <svg viewBox="0 0 12 12" width="11" height="11" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M3 4.5L6 7.5L9 4.5" /></svg>
      </span>
    </span>
  );
}
