import React from 'react';

export function Tooltip({ content, side = 'top', children, className = '', ...rest }) {
  const [show, setShow] = React.useState(false);
  return (
    <span
      className={['jp-tooltip-wrap', className].filter(Boolean).join(' ')}
      onMouseEnter={() => setShow(true)}
      onMouseLeave={() => setShow(false)}
      onFocus={() => setShow(true)}
      onBlur={() => setShow(false)}
      {...rest}
    >
      {children}
      {show && <span className="jp-tooltip" data-side={side} role="tooltip">{content}</span>}
    </span>
  );
}
