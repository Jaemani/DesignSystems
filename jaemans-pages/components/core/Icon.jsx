import React from 'react';

/* Lucide, loaded from CDN by the host page:
   <script src="https://unpkg.com/lucide@latest/dist/umd/lucide.js"></script> */
export function Icon({ name, size = 16, strokeWidth = 1.5, className = '', style, ...rest }) {
  const ref = React.useRef(null);
  React.useEffect(() => {
    let timer;
    const draw = () => {
      const el = ref.current;
      if (!el || !window.lucide || !window.lucide.createIcons) return false;
      el.innerHTML = '<i data-lucide="' + name + '"></i>';
      window.lucide.createIcons({ attrs: { width: size, height: size, 'stroke-width': strokeWidth } });
      return true;
    };
    if (!draw()) timer = setInterval(() => { if (draw()) clearInterval(timer); }, 120);
    return () => clearInterval(timer);
  }, [name, size, strokeWidth]);
  return (
    <span
      ref={ref}
      className={['jp-icon', className].filter(Boolean).join(' ')}
      style={{ width: size, height: size, ...style }}
      aria-hidden="true"
      {...rest}
    />
  );
}
