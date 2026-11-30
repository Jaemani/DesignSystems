import React from 'react';

/* Scatter — two measures per item. Points are 5px, filled at 70% so overlaps read
   as density. Same hairline grid, same readout, same mono axis as Chart. */
export function Scatter({ series = [], height = 200, xLabel, yLabel, format = (v) => String(v), className = '', ...rest }) {
  const width = 600;
  const pad = { top: 8, right: 8, bottom: 8, left: 8 };
  const pts = series.flatMap((s) => s.points);
  const xs = pts.map((p) => p.x), ys = pts.map((p) => p.y);
  const x0 = Math.min(...xs, 0), x1 = Math.max(...xs, 1), y0 = Math.min(...ys, 0), y1 = Math.max(...ys, 1);
  const w = width - pad.left - pad.right, h = height - pad.top - pad.bottom;
  const X = (v) => pad.left + ((v - x0) / (x1 - x0 || 1)) * w;
  const Y = (v) => pad.top + h - ((v - y0) / (y1 - y0 || 1)) * h;
  const [hover, setHover] = React.useState(null);

  return (
    <div className={['jp-chart', className].filter(Boolean).join(' ')} data-type="scatter" {...rest}>
      <div className="jp-chart-plot">
        <svg viewBox={`0 0 ${width} ${height}`} width="100%" height={height} preserveAspectRatio="none" role="img" aria-hidden="true">
          {[0, 0.5, 1].map((g) => (
            <line key={'h' + g} x1={pad.left} x2={width - pad.right} y1={pad.top + h * g} y2={pad.top + h * g} stroke="var(--border-subtle)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
          ))}
        </svg>
        {/* Dots are HTML so they stay round under the plot's non-uniform scale. */}
        {series.map((s, si) => s.points.map((p, pi) => {
          const on = hover && hover.si === si && hover.pi === pi;
          return (
            <span key={si + '-' + pi} className="jp-scatter-dot" data-on={on ? 'true' : undefined}
              style={{ left: `${(X(p.x) / width) * 100}%`, top: `${(Y(p.y) / height) * 100}%`, background: s.color || `var(--chart-${(si % 5) + 1})` }}
              onMouseEnter={() => setHover({ si, pi })} onMouseLeave={() => setHover(null)}></span>
          );
        }))}
        {hover && (() => {
          const s = series[hover.si], p = s.points[hover.pi];
          return (
            <div className="jp-chart-readout" style={{ left: `${(X(p.x) / width) * 100}%`, top: `${(Y(p.y) / height) * 100}%` }}>
              <span className="jp-chart-readout-k">{p.label || s.name}</span>
              <span className="jp-chart-readout-row"><span>{xLabel || 'x'}</span><b>{format(p.x)}</b></span>
              <span className="jp-chart-readout-row"><span>{yLabel || 'y'}</span><b>{format(p.y)}</b></span>
            </div>
          );
        })()}
      </div>
      {(xLabel || yLabel) && (
        <div className="jp-chart-labels"><span>{yLabel ? '↑ ' + yLabel : ''}</span><span>{xLabel ? xLabel + ' →' : ''}</span></div>
      )}
    </div>
  );
}
