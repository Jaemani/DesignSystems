import React from 'react';

const FOCUSABLE = 'a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';

/* Modal dialog. Guarantees, not suggestions:
   - labelled: aria-labelledby → title, aria-describedby → description (auto ids)
   - initial focus: first element marked [data-autofocus], else the first focusable, else the panel
   - focus trapped: Tab / Shift+Tab cycle inside the panel
   - focus restored: to whatever had focus before it opened
   - Esc and overlay click call onClose (dismissible={false} disables both)
   - body scroll locked while open */
export function Dialog({ open = true, title, description, footer, onClose, dismissible = true, width = 440, children, className = '', ...rest }) {
  const panel = React.useRef(null);
  /* onClose lives in a ref: consumers pass inline arrows, and re-running the focus effect on
     every parent render would restore-then-steal focus on each keystroke in a form dialog. */
  const closeRef = React.useRef(onClose);
  closeRef.current = onClose;
  const uid = React.useId().replace(/:/g, '');
  const titleId = `jp-dlg-t-${uid}`, descId = `jp-dlg-d-${uid}`;

  React.useEffect(() => {
    if (!open) return;
    const prev = document.activeElement;
    const el = panel.current;
    const first = el && (el.querySelector('[data-autofocus]') || el.querySelector(FOCUSABLE));
    (first || el)?.focus({ preventScroll: true });
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (e) => {
      if (e.key === 'Escape' && dismissible && closeRef.current) { e.stopPropagation(); closeRef.current(); return; }
      if (e.key !== 'Tab' || !el) return;
      const items = [...el.querySelectorAll(FOCUSABLE)].filter((n) => n.offsetParent !== null);
      if (!items.length) { e.preventDefault(); el.focus(); return; }
      const a = items[0], z = items[items.length - 1];
      if (e.shiftKey && (document.activeElement === a || document.activeElement === el)) { e.preventDefault(); z.focus(); }
      else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
    };
    document.addEventListener('keydown', onKey, true);
    return () => {
      document.removeEventListener('keydown', onKey, true);
      document.body.style.overflow = overflow;
      if (prev && typeof prev.focus === 'function' && document.contains(prev)) prev.focus({ preventScroll: true });
    };
  }, [open, dismissible]);

  if (!open) return null;
  return (
    <div className="jp-overlay" onMouseDown={(e) => { if (e.target === e.currentTarget && dismissible && closeRef.current) closeRef.current(); }} role="presentation">
      <div
        ref={panel}
        tabIndex={-1}
        className={['jp-dialog', className].filter(Boolean).join(' ')}
        style={{ maxWidth: width }}
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? titleId : undefined}
        aria-describedby={description ? descId : undefined}
        {...rest}
      >
        {(title || description) && (
          <div className="jp-dialog-head">
            <div style={{ flex: 1, minWidth: 0 }}>
              {title && <h2 id={titleId} className="jp-dialog-title">{title}</h2>}
              {description && <p id={descId} className="jp-dialog-desc">{description}</p>}
            </div>
          </div>
        )}
        {children && <div className="jp-dialog-body">{children}</div>}
        {footer && <div className="jp-dialog-foot">{footer}</div>}
      </div>
    </div>
  );
}
