import React from 'react';

export function Callout({ tone = 'accent', title, icon, children, className = '', ...rest }) {
  return (
    <div className={['jp-callout', className].filter(Boolean).join(' ')} data-tone={tone} {...rest}>
      {icon && <span className="jp-callout-icon">{icon}</span>}
      <div>
        {title && <div className="jp-callout-title">{title}</div>}
        {children}
      </div>
    </div>
  );
}
