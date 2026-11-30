import React from 'react';

/* Heatmap — a grid of intensities, single hue. Steps mix --chart-1 into --surface-2
   so the ramp follows theme, mode and brand with no extra tokens. Zero is surface-2,
   not empty — a gap would read as missing data. */
const STEPS = [0, 22, 45, 70, 100];

export function Heatmap({ rows = [], columns, rowLabels, color = 'var(--chart-1)', max, format = (v) => String(v), scale = true, className = '', ...rest }) {
  const flat = rows.flat();
  const top = max ?? Math.max(...flat, 1);
  const cols = columns || (rows[0] ? rows[0].length : 0);
  const step = (v) => (v <= 0 ? 0 : STEPS[Math.min(STEPS.length - 1, Math.ceil((v / top) * (STEPS.length - 1)))]);
  const bg = (p) => (p === 0 ? 'var(--surface-2)' : `color-mix(in oklab, ${color} ${p}%, var(--surface-2))`);
  const [hover, setHover] = React.useState(null);

  return (
    <div className={['jp-chart', className].filter(Boolean).join(' ')} data-type="heatmap" {...rest}>
      <div className="jp-chart-plot">
        <div className="jp-heatmap" style={{ gridTemplateColumns: `${rowLabels ? 'auto ' : ''}repeat(${cols}, minmax(0,1fr))` }}>
          {rows.map((r, ri) => (
            <React.Fragment key={ri}>
              {rowLabels && <span className="jp-heatmap-rowlabel">{rowLabels[ri]}</span>}
              {r.map((v, ci) => (
                <span key={ci} className="jp-heatmap-cell" style={{ background: bg(step(v)), outline: hover && hover.ri === ri && hover.ci === ci ? '1px solid var(--text-primary)' : 'none' }}
                  onMouseEnter={() => setHover({ ri, ci, v })} onMouseLeave={() => setHover(null)}></span>
              ))}
            </React.Fragment>
          ))}
        </div>
        {hover && (
          <div className="jp-chart-readout" style={{ left: `${((hover.ci + 0.5) / cols) * 100}%`, top: `${(hover.ri / rows.length) * 100}%` }}>
            {rowLabels && <span className="jp-chart-readout-k">{rowLabels[hover.ri]} · {hover.ci + 1}</span>}
            <span className="jp-chart-readout-row"><b style={{ marginLeft: 0, paddingLeft: 0 }}>{format(hover.v)}</b></span>
          </div>
        )}
      </div>
      {scale && (
        <div className="jp-heatmap-scale"><span>Less</span>{STEPS.map((p) => <i key={p} style={{ background: bg(p) }}></i>)}<span>More</span></div>
      )}
    </div>
  );
}
