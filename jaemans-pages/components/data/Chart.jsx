import React from 'react';

/* Chart — line · area · bar · stacked · sparkline.
   One geometry, one set of rules: hairline grid at 0/50/100%, mono labels, no chart
   chrome beyond that. Multi-series accepts `series: [{ name, values, color? }]`;
   colours default to --chart-1…5 in order. Hover shows a single readout — the
   system's only tooltip shape for data. */

const PAD = { top: 8, right: 4, bottom: 4, left: 4 };

function norm(data, series) {
  if (series && series.length) return series.map((s, i) => ({ name: s.name, values: s.values, color: s.color || `var(--chart-${(i % 5) + 1})` }));
  return [{ name: '', values: data.map((d) => (typeof d === 'number' ? d : d.value)), color: null }];
}

export function Chart({
  data = [], series, type = 'line', height = 160, labels, color = 'var(--chart-1)',
  fill = true, grid = true, showAxis = true, format = (v) => String(v), className = '', ...rest
}) {
  const width = 600;
  const S = norm(data, series);
  if (S[0].color == null) S[0].color = color;
  const n = Math.max(...S.map((s) => s.values.length), 1);
  const stacked = type === 'stacked';
  const isSpark = type === 'sparkline';
  const totals = Array.from({ length: n }, (_, i) => S.reduce((a, s) => a + (s.values[i] || 0), 0));
  const all = stacked ? totals : S.flatMap((s) => s.values);
  const max = Math.max(...all, 0), min = Math.min(...all, 0), span = max - min || 1;
  const pad = isSpark || !showAxis ? { top: 2, right: 2, bottom: 2, left: 2 } : PAD;
  const w = width - pad.left - pad.right, h = height - pad.top - pad.bottom;
  const x = (i) => pad.left + (n === 1 ? w / 2 : (i / (n - 1)) * w);
  const y = (v) => pad.top + h - ((v - min) / span) * h;
  const base = pad.top + h;
  const uid = React.useId().replace(/:/g, '');
  const [hover, setHover] = React.useState(null);
  const ref = React.useRef(null);

  const onMove = (e) => {
    if (isSpark) return;
    const r = ref.current.getBoundingClientRect();
    const px = ((e.clientX - r.left) / r.width) * width;
    const bars = type === 'bar' || stacked;
    const i = bars ? Math.floor(((px - pad.left) / w) * n) : Math.round(((px - pad.left) / w) * (n - 1));
    setHover(i >= 0 && i < n ? i : null);
  };

  const path = (vals) => vals.map((v, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)} ${y(v).toFixed(1)}`).join(' ');
  const bw = w / n;

  return (
    <div className={['jp-chart', className].filter(Boolean).join(' ')} data-type={type} {...rest}>
      <div className="jp-chart-plot" onMouseMove={onMove} onMouseLeave={() => setHover(null)}>
        <svg ref={ref} viewBox={`0 0 ${width} ${height}`} width="100%" height={height} preserveAspectRatio="none" role="img" aria-hidden="true">
          {grid && !isSpark && [0, 0.5, 1].map((g) => (
            <line key={g} x1={pad.left} x2={width - pad.right} y1={pad.top + h * g} y2={pad.top + h * g} stroke="var(--border-subtle)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
          ))}

          {type === 'bar' && S.map((s, si) => s.values.map((v, i) => {
            const gw = (bw * 0.64) / S.length;
            const bx = pad.left + i * bw + bw * 0.18 + si * gw;
            return <rect key={si + '-' + i} x={bx} y={y(v)} width={Math.max(gw - (S.length > 1 ? 1 : 0), 1)} height={Math.max(base - y(v), 1)} fill={s.color} rx="1" opacity={hover == null || hover === i ? 1 : 0.45} />;
          }))}

          {stacked && Array.from({ length: n }, (_, i) => {
            let acc = 0;
            return S.map((s, si) => {
              const v = s.values[i] || 0;
              const y0 = y(acc), y1 = y(acc + v);
              acc += v;
              return <rect key={si + '-' + i} x={pad.left + i * bw + bw * 0.18} y={y1} width={bw * 0.64} height={Math.max(y0 - y1 - 1, 0)} fill={s.color} opacity={hover == null || hover === i ? 1 : 0.45} />;
            });
          })}

          {(type === 'line' || type === 'area' || isSpark) && S.map((s, si) => {
            const d = path(s.values);
            const showFill = (type === 'area') || (fill && type === 'line' && S.length === 1);
            return (
              <g key={si}>
                {showFill && (
                  <>
                    <defs>
                      <linearGradient id={`g${uid}${si}`} x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor={s.color} stopOpacity={type === 'area' ? 0.22 : 0.16} />
                        <stop offset="100%" stopColor={s.color} stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    <path d={`${d} L${x(s.values.length - 1).toFixed(1)} ${base} L${x(0).toFixed(1)} ${base} Z`} fill={`url(#g${uid}${si})`} />
                  </>
                )}
                <path d={d} fill="none" stroke={s.color} strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
              </g>
            );
          })}

          {hover != null && (type === 'line' || type === 'area') && (
            <line x1={x(hover)} x2={x(hover)} y1={pad.top} y2={base} stroke="var(--border-strong)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
          )}
        </svg>

        {hover != null && (
          <div className="jp-chart-readout" style={{ left: `${(((type === 'bar' || stacked) ? pad.left + (hover + 0.5) * bw : x(hover)) / width) * 100}%` }}>
            {labels && labels.length === n && <span className="jp-chart-readout-k">{labels[hover]}</span>}
            {S.map((s) => (
              <span key={s.name || 'v'} className="jp-chart-readout-row">
                {S.length > 1 && <i style={{ background: s.color }}></i>}
                {s.name && <span>{s.name}</span>}
                <b>{format(s.values[hover])}</b>
              </span>
            ))}
            {stacked && S.length > 1 && <span className="jp-chart-readout-row" data-total="true"><span>Total</span><b>{format(totals[hover])}</b></span>}
          </div>
        )}
      </div>
      {labels && !isSpark && showAxis && (
        <div className="jp-chart-labels">{(labels.length === n && n > 2 ? [labels[0], labels[n - 1]] : labels).map((l) => <span key={l}>{l}</span>)}</div>
      )}
    </div>
  );
}
