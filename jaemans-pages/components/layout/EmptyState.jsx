import React from 'react';
import { Icon } from '../core/Icon.jsx';

export function EmptyState({ icon, title, children, actions, variant = 'solid', className = '', ...rest }) {
  return (
    <div className={['jp-empty', className].filter(Boolean).join(' ')} data-variant={variant} {...rest}>
      {icon && <span className="jp-empty-icon"><Icon name={icon} size={20} /></span>}
      <div className="jp-empty-title">{title}</div>
      {children && <p className="jp-empty-body">{children}</p>}
      {actions && <div className="jp-empty-actions">{actions}</div>}
    </div>
  );
}
