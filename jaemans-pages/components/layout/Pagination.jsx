import React from 'react';
import { Button } from '../core/Button.jsx';

export function Pagination({ status, onMore, moreLabel = 'Load more', prev, next, align = 'center', className = '', ...rest }) {
  return (
    <nav className={['jp-pagination', className].filter(Boolean).join(' ')} data-align={align} {...rest}>
      {prev}
      {status && <span className="jp-pagination-status">{status}</span>}
      {onMore && <Button variant="secondary" onClick={onMore}>{moreLabel}</Button>}
      {next}
    </nav>
  );
}
