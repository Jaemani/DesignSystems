import React from 'react';

export function StatCard({ label, value, unit, delta, trend, foot, className = '', ...rest }) {
  return (
    <div className={['jp-stat', className].filter(Boolean).join(' ')} {...rest}>
      <span className="jp-stat-label">{label}</span>
      <span className="jp-stat-value">
        {value}
        {unit && <span style={{ fontSize: 'var(--text-md)', color: 'var(--text-muted)' }}>{unit}</span>}
        {delta && <span className="jp-stat-delta" data-trend={trend}>{delta}</span>}
      </span>
      {foot && <span className="jp-stat-foot">{foot}</span>}
    </div>
  );
}
