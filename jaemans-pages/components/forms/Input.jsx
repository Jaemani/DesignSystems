import React from 'react';

export function Input({ size = 'md', invalid = false, icon, trailing, multiline = false, className = '', ...rest }) {
  const cls = ['jp-input', className].filter(Boolean).join(' ');
  const control = multiline
    ? <textarea className={cls} data-size={size} data-invalid={invalid || undefined} {...rest} />
    : <input className={cls} data-size={size} data-invalid={invalid || undefined} {...rest} />;
  if (!icon && !trailing) return control;
  return (
    <span className="jp-input-wrap">
      {icon && <span className="jp-input-icon">{icon}</span>}
      {control}
      {trailing && <span className="jp-input-trail">{trailing}</span>}
    </span>
  );
}
