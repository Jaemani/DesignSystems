import React from 'react';

export function SideNav({ sections = [], value, onChange, className = '', ...rest }) {
  return (
    <nav className={['jp-sidenav', className].filter(Boolean).join(' ')} {...rest}>
      {sections.map((section, si) => (
        <React.Fragment key={si}>
          {section.label && <div className="jp-sidenav-group">{section.label}</div>}
          {(section.items || []).map((it) => (
            <button
              key={it.value}
              className="jp-navitem"
              data-active={value === it.value || undefined}
              onClick={() => onChange && onChange(it.value)}
            >
              {it.icon}
              <span>{it.label}</span>
              {it.trailing !== undefined && <span className="jp-navitem-trail">{it.trailing}</span>}
            </button>
          ))}
        </React.Fragment>
      ))}
    </nav>
  );
}
