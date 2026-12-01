import React from 'react';

const Caret = () => (
  <span className="jp-menu-caret" aria-hidden="true">
    <svg viewBox="0 0 12 12" width="11" height="11" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M3 4.5L6 7.5L9 4.5" /></svg>
  </span>
);

/** Drawn dropdown on <details>. Items: { label, href?, onClick?, current?, hint? }. */
export function Menu({ label, items = [], variant, align = 'end', ariaLabel, className = '' }) {
  return (
    <details className={['jp-menu', className].filter(Boolean).join(' ')} data-variant={variant} data-align={align}>
      <summary aria-label={ariaLabel}>{label}<Caret /></summary>
      <ul className="jp-menu-list">
        {items.map((it) => {
          const inner = (
            <>
              <span className="jp-menu-check">{it.current ? '✓' : ''}</span>
              <span>{it.label}</span>
              {it.hint && <span className="jp-menu-key">{it.hint}</span>}
            </>
          );
          return (
            <li key={it.label}>
              {it.href
                ? <a href={it.href} aria-current={it.current ? 'true' : undefined} hrefLang={it.hrefLang} lang={it.lang}>{inner}</a>
                : <button type="button" onClick={it.onClick} aria-current={it.current ? 'true' : undefined}>{inner}</button>}
            </li>
          );
        })}
      </ul>
    </details>
  );
}
