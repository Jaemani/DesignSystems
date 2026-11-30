import React from 'react';
import { ChartLegend } from './ChartLegend.jsx';

/* Donut — parts of one whole, at most five slices. A 1px canvas gap separates
   slices instead of a stroke colour. The centre carries the total, not a label. */
export function Donut({ data = [], size = 128, thickness = 14, total, centerLabel = 'Total', format = (v) => String(v), legend = true, className = '', ...rest }) {
  const sum = data.reduce((a, d) => a + d.value, 0) || 1;
  const r = (size - thickness) / 2;
  const c = 2 * Math.PI * r;
  const [hover, setHover] = React.useState(null);
  let acc = 0;
  const items = data.map((d, i) => ({ ...d, color: d.color || `var(--chart-${(i % 5) + 1})` }));

  return (
    <div className={['jp-donut', className].filter(Boolean).join(' ')} {...rest}>
      <div className="jp-donut-ring" style={{ width: size, height: size }}>
        <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} role="img" aria-hidden="true" style={{ transform: 'rotate(-90deg)' }}>
          <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--surface-2)" strokeWidth={thickness} />
          {items.map((d, i) => {
            const len = (d.value / sum) * c;
            const gap = items.length > 1 ? Math.min(2, len / 3) : 0;
            const el = (
              <circle key={d.name} cx={size / 2} cy={size / 2} r={r} fill="none" stroke={d.color} strokeWidth={thickness}
                strokeDasharray={`${Math.max(len - gap, 0)} ${c}`} strokeDashoffset={-acc}
                opacity={hover == null || hover === i ? 1 : 0.4}
                onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)} style={{ transition: 'opacity var(--duration-fast) var(--ease-out)' }} />
            );
            acc += len;
            return el;
          })}
        </svg>
        <div className="jp-donut-center">
          <b>{format(hover != null ? items[hover].value : (total ?? sum))}</b>
          <span>{hover != null ? items[hover].name : centerLabel}</span>
        </div>
      </div>
      {legend && <ChartLegend items={items} layout="stack" format={format} />}
    </div>
  );
}
