import React from 'react';

/* Legend. Swatch + name, optional value. Above the plot, never inside it.
   A single-series chart has no legend — its title already names the series. */
export function ChartLegend({ items = [], shape = 'square', layout = 'row', format = (v) => String(v), className = '', ...rest }) {
  return (
    <div className={['jp-legend', className].filter(Boolean).join(' ')} data-layout={layout} {...rest}>
      {items.map((it, i) => (
        <span key={it.name} className="jp-legend-item" data-shape={shape}>
          <i style={{ background: it.color || `var(--chart-${(i % 5) + 1})` }}></i>
          <span>{it.name}</span>
          {it.value != null && <b>{format(it.value)}</b>}
        </span>
      ))}
    </div>
  );
}
