import React from 'react';

export function Tabs({ items = [], value, onChange, variant = 'underline', className = '', ...rest }) {
  const [internal, setInternal] = React.useState(value ?? (items[0] && (items[0].value ?? items[0])));
  const active = value !== undefined ? value : internal;
  const pick = (v) => { setInternal(v); if (onChange) onChange(v); };
  return (
    <div className={['jp-tabs', className].filter(Boolean).join(' ')} data-variant={variant} role="tablist" {...rest}>
      {items.map((it) => {
        const item = typeof it === 'string' ? { value: it, label: it } : it;
        return (
          <button
            key={item.value}
            className="jp-tab"
            role="tab"
            aria-selected={active === item.value}
            data-active={active === item.value || undefined}
            onClick={() => pick(item.value)}
          >
            {item.label}
            {item.count !== undefined && <span className="jp-tab-count">{item.count}</span>}
          </button>
        );
      })}
    </div>
  );
}
