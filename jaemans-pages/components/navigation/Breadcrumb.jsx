import React from 'react';

export function Breadcrumb({ items = [], separator = '/', className = '', ...rest }) {
  return (
    <nav className={['jp-crumbs', className].filter(Boolean).join(' ')} aria-label="Breadcrumb" {...rest}>
      {items.map((it, i) => {
        const item = typeof it === 'string' ? { label: it } : it;
        const last = i === items.length - 1;
        return (
          <React.Fragment key={i}>
            {i > 0 && <span className="jp-crumb-sep">{separator}</span>}
            {last || !item.href
              ? <span aria-current={last ? 'page' : undefined}>{item.label}</span>
              : <a href={item.href}>{item.label}</a>}
          </React.Fragment>
        );
      })}
    </nav>
  );
}
