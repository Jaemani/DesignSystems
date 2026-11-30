import React from 'react';

export function PageHeader({ eyebrow, title, lede, meta, actions, size = 'md', divider = false, className = '', ...rest }) {
  return (
    <header className={['jp-pagehead', className].filter(Boolean).join(' ')} data-size={size} data-divider={divider || undefined} {...rest}>
      <div className="jp-pagehead-main">
        {eyebrow && <div className="jp-pagehead-eyebrow">{eyebrow}</div>}
        <h1 className="jp-pagehead-title">{title}</h1>
        {lede && <p className="jp-pagehead-lede">{lede}</p>}
        {meta && meta.length > 0 && (
          <div className="jp-pagehead-meta">
            {meta.map((m, i) => (
              <React.Fragment key={i}>{i > 0 && <i>·</i>}<span>{m}</span></React.Fragment>
            ))}
          </div>
        )}
      </div>
      {actions && <div className="jp-pagehead-aside">{actions}</div>}
    </header>
  );
}
