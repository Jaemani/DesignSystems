const { Icon, IconButton, Tooltip, Kbd, SideNav, Breadcrumb, Badge, Select, Input } = window.JaemanSPagesDesignSystem_1cc71b;

function DocsHeader({ theme, onTheme, onSearch }) {
  return (
    <header className="jp-docs-head">
      <div style={{ display: 'flex', alignItems: 'center', gap: 9, fontSize: 'var(--text-md)', fontWeight: 500, letterSpacing: '-.03em' }}>
        <span>Jaeman<span style={{ color: 'var(--accent-text)' }}>.</span>Pages</span>
        <span style={{ color: 'var(--text-faint)', fontWeight: 400 }}>/</span>
        <span style={{ color: 'var(--text-secondary)', fontWeight: 400 }}>Docs</span>
      </div>
      <nav className="jp-docs-head-nav" style={{ marginLeft: 20 }}>
        {['Guides', 'Reference', 'Changelog'].map((n, i) => (
          <a key={n} href="#" style={{ color: i === 0 ? 'var(--text-primary)' : 'var(--text-muted)' }}>{n}</a>
        ))}
      </nav>
      <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 8 }}>
        <button className="jp-input" onClick={onSearch} style={{ maxWidth: 200, height: 30, cursor: 'pointer', color: 'var(--text-faint)' }}>{/* jp-allow faint-text — search placeholder */}
          <Icon name="search" size={14} /> Search docs
          <span style={{ marginLeft: 'auto' }}><Kbd>/</Kbd></span>
        </button>
        <span className="jp-docs-version"><Select size="sm" options={['v2 · latest', 'v1 · legacy']} /></span>
        <Tooltip content={theme === 'dark' ? 'Light theme' : 'Dark theme'} side="bottom">
          <IconButton label="Theme" onClick={onTheme}><Icon name={theme === 'dark' ? 'sun' : 'moon'} size={15} /></IconButton>
        </Tooltip>
        <Tooltip content="Source" side="bottom"><IconButton label="Source"><Icon name="code-xml" size={15} /></IconButton></Tooltip>
      </div>
    </header>
  );
}

const NAV = [
  { label: 'Getting started', items: [
    { value: 'install', label: 'Installation' },
    { value: 'tokens', label: 'Design tokens' },
    { value: 'themes', label: 'Themes & modes' },
  ] },
  { label: 'Components', items: [
    { value: 'button', label: 'Button' },
    { value: 'form', label: 'Form controls' },
    { value: 'table', label: 'Table' },
    { value: 'dialog', label: 'Dialog' },
  ] },
  { label: 'Guides', items: [
    { value: 'density', label: 'Density & modes' },
    { value: 'motion', label: 'Motion' },
    { value: 'a11y', label: 'Accessibility' },
  ] },
];

function DocsNav({ value, onChange }) {
  return (
    <aside className="jp-docs-rail">
      <SideNav value={value} onChange={onChange} sections={NAV} />
    </aside>
  );
}

function Toc({ items, active }) {
  return (
    <aside className="jp-docs-toc-rail">
      <div className="jp-sidenav-group" style={{ padding: 0, marginBottom: 12 }}>On this page</div>
      <div style={{ display: 'grid', gap: 9, borderLeft: '1px solid var(--border-subtle)' }}>
        {items.map((t) => (
          <a key={t} href="#" style={{ fontSize: 'var(--text-xs)', lineHeight: 1.45, paddingLeft: 12, marginLeft: -1, color: t === active ? 'var(--accent-text)' : 'var(--text-muted)', borderLeft: t === active ? '1px solid var(--accent)' : '1px solid transparent' }}>{t}</a>
        ))}
      </div>
      <div style={{ marginTop: 22, paddingTop: 16, borderTop: '1px solid var(--border-subtle)', display: 'grid', gap: 9 }}>
        <a href="#" style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 7 }}><Icon name="pencil" size={12} /> Edit this page</a>
        <a href="#" style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 7 }}><Icon name="message-square" size={12} /> Report an issue</a>
      </div>
    </aside>
  );
}

function SearchDialog({ open, onClose }) {
  if (!open) return null;
  const results = [
    ['Design tokens', 'Getting started', 'Every value in the system is a CSS custom property…'],
    ['Themes & modes', 'Getting started', 'data-theme flips light and dark; data-mode flips Console…'],
    ['Table', 'Components', 'Dense record list. Hairline rules, mono uppercase headers…'],
  ];
  return (
    <div className="jp-overlay" style={{ alignItems: 'flex-start', paddingTop: 110 }} onClick={onClose}>
      <div className="jp-dialog" style={{ maxWidth: 560 }} onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '13px 16px', borderBottom: '1px solid var(--border-subtle)' }}>
          <Icon name="search" size={15} />
          <input autoFocus defaultValue="token" style={{ flex: 1, border: 0, background: 'none', outline: 'none', fontSize: 'var(--text-base)', color: 'var(--text-primary)' }} />
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-2xs)', color: 'var(--text-muted)' }}>esc</span>
        </div>
        <div style={{ padding: 8 }}>
          {results.map(([title, section, snip]) => (
            <div key={title} className="jp-navitem" style={{ height: 'auto', padding: '10px', alignItems: 'flex-start', flexDirection: 'column', gap: 3 }}>
              <span style={{ display: 'flex', gap: 8, alignItems: 'center', color: 'var(--text-primary)' }}>{title}<span style={{ fontSize: 'var(--text-2xs)', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>{section}</span></span>
              <span style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>{snip}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { DocsHeader, DocsNav, Toc, SearchDialog, NAV });
