import React from 'react';

export function Table({ columns = [], rows = [], density = 'compact', empty = 'Nothing here yet.', className = '', ...rest }) {
  return (
    <div className="jp-table-wrap">
    <table className={['jp-table', className].filter(Boolean).join(' ')} data-density={density} {...rest}>
      <thead>
        <tr>{columns.map((c) => <th key={c.key} style={{ width: c.width, textAlign: c.numeric ? 'right' : undefined }}>{c.label}</th>)}</tr>
      </thead>
      <tbody>
        {rows.length === 0 && (
          <tr><td colSpan={columns.length} style={{ color: 'var(--text-muted)', padding: 'var(--space-8) var(--space-3)', textAlign: 'center' }}>{empty}</td></tr>
        )}
        {rows.map((row, i) => (
          <tr key={row.id ?? i}>
            {columns.map((c) => (
              <td key={c.key} data-numeric={c.numeric || undefined}>
                {c.render ? c.render(row) : row[c.key]}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
    </div>
  );
}
