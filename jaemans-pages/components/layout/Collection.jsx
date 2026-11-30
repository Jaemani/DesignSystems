import React from 'react';
import { Badge } from '../core/Badge.jsx';
import { Tag } from '../core/Tag.jsx';
import { Icon } from '../core/Icon.jsx';
import { Figure } from './Figure.jsx';

function groupBy(items, key) {
  const out = [];
  items.forEach((it) => {
    const k = it[key] ?? '';
    const g = out.find((x) => x.key === k);
    if (g) g.items.push(it); else out.push({ key: k, items: [it] });
  });
  return out;
}

export function Collection({ items = [], layout = 'ledger', groupKey = 'group', density = 'default', columns = 2, meta, className = '', ...rest }) {
  const cls = ['jp-collection', className].filter(Boolean).join(' ');
  const head = meta && meta.length > 0 && (
    <div className="jp-collection-meta">
      {meta.map((m, i) => <React.Fragment key={i}>{i > 0 && <i>·</i>}<span>{m}</span></React.Fragment>)}
    </div>
  );

  if (layout === 'plates') {
    return (
      <div className={cls} data-layout="plates" {...rest}>
        {head}
        <div className="jp-plates" style={{ '--plate-cols': columns }}>
          {items.map((it, i) => (
            <a className="jp-plate" key={it.id ?? i} href={it.href || '#'}>
              <Figure ratio={it.ratio || '4 / 3'} src={it.image} label={it.imageLabel || 'Image'} />
              <div className="jp-plate-head">
                <span className="jp-plate-title">{it.title}</span>
                {it.group && <span className="jp-plate-key">{it.group}</span>}
              </div>
              {it.description && <p className="jp-plate-desc">{it.description}</p>}
              <div className="jp-plate-foot">
                {it.status && <Badge tone={it.tone || 'neutral'}>{it.status}</Badge>}
                {it.kind && <span className="jp-ledger-kind">{it.kind}</span>}
              </div>
            </a>
          ))}
        </div>
      </div>
    );
  }

  if (layout === 'deck') {
    return (
      <div className={cls} data-layout="deck" {...rest}>
        {head}
        <div className="jp-deck">
          {items.map((it, i) => (
            <a className="jp-deck-item" key={it.id ?? i} href={it.href || '#'}>
              <div className="jp-deck-head">
                <span className="jp-deck-index">{it.index || String(i + 1).padStart(2, '0')}</span>
                <span className="jp-deck-title">{it.title}</span>
                <span className="jp-deck-key">{[it.group, it.kind].filter(Boolean).join(' · ')}</span>
              </div>
              {it.description && <p className="jp-deck-desc">{it.description}</p>}
              {i === 0 && it.tags && (
                <div className="jp-deck-foot">
                  {it.tags.map((t) => <Tag key={t}>{t}</Tag>)}
                  {it.cta && (
                    <span style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 7, fontSize: 'var(--text-sm)', color: 'var(--accent-text)' }}>
                      {it.cta} <Icon name="arrow-right" size={14} />
                    </span>
                  )}
                </div>
              )}
            </a>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className={cls} data-layout="ledger" data-density={density} {...rest}>
      {head}
      {groupBy(items, groupKey).map((g) => (
        <div className="jp-ledger-group" key={g.key}>
          <div className="jp-ledger-key">{g.key}</div>
          <div>
            {g.items.map((it, i) => (
              <a className="jp-ledger-item" key={it.id ?? i} href={it.href || '#'}>
                <span className="jp-ledger-date">{it.date}</span>
                <span className="jp-ledger-title">{it.title}</span>
                <span className="jp-ledger-kind">{it.kind}</span>
                <span className="jp-ledger-meta">{it.meta}</span>
              </a>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
