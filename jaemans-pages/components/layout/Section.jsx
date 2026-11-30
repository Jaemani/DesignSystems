import React from 'react';

export function Section({ index, title, lede, actions, size = 'md', rule = false, children, className = '', ...rest }) {
  return (
    <section className={['jp-section', className].filter(Boolean).join(' ')} data-size={size} data-rule={rule || undefined} {...rest}>
      {(title || actions) && (
        <div className="jp-section-head">
          {index && <span className="jp-section-index">{index}</span>}
          {title && <h2 className="jp-section-title">{title}</h2>}
          {actions && <div className="jp-section-aside">{actions}</div>}
        </div>
      )}
      {lede && <p className="jp-section-lede">{lede}</p>}
      {children}
    </section>
  );
}
