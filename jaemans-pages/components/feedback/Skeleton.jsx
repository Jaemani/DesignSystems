import React from 'react';

export function Skeleton({ variant = 'line', width, height, lines = 1, className = '', style, ...rest }) {
  if (variant === 'text' && lines > 1) {
    return (
      <div className={['jp-skeleton-stack', className].filter(Boolean).join(' ')} style={style} {...rest}>
        {Array.from({ length: lines }).map((_, i) => (
          <span key={i} className="jp-skeleton" data-variant="line" style={{ width: i === lines - 1 ? '62%' : '100%' }} />
        ))}
      </div>
    );
  }
  return <span className={['jp-skeleton', className].filter(Boolean).join(' ')} data-variant={variant} style={{ width, height, ...style }} {...rest} />;
}
