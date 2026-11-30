const { Icon, IconButton, Tooltip, Tag } = window.JaemanSPagesDesignSystem_1cc71b;

function SiteHeader({ theme, onTheme }) {
  return (
    <header className="jp-site-head">
      <a href="#" style={{ fontFamily: 'var(--font-serif)', fontSize: 'var(--text-xl)', fontWeight: 500, letterSpacing: '-.012em', color: 'var(--text-primary)' }}>Jaeman&rsquo;s Pages</a>
      <nav className="jp-site-nav">
        {[['Work', true], ['Writing', false], ['Notes', false], ['About', false]].map(([n, on]) => (
          <a key={n} href="#" style={{ color: on ? 'var(--text-primary)' : 'var(--text-muted)', paddingBottom: 3, borderBottom: on ? '1px solid var(--accent)' : '1px solid transparent' }}>{n}</a>
        ))}
      </nav>
      <Tooltip content={theme === 'dark' ? 'Light' : 'Dark'} side="bottom">
        <IconButton label="Theme" onClick={onTheme}><Icon name={theme === 'dark' ? 'sun' : 'moon'} size={15} /></IconButton>
      </Tooltip>
    </header>
  );
}

function Figure({ ratio = '16 / 9', caption, label = 'Image' }) {
  return (
    <figure style={{ margin: 0 }}>
      <div style={{ aspectRatio: ratio, background: 'var(--surface-3)', border: '1px solid var(--border-subtle)', display: 'grid', placeItems: 'center', color: 'var(--text-faint)' }}>{/* jp-allow faint-text — empty Figure label */}
        <div style={{ display: 'grid', justifyItems: 'center', gap: 8 }}>
          <Icon name="image" size={20} />
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-2xs)', letterSpacing: '.14em', textTransform: 'uppercase' }}>{label}</span>
        </div>
      </div>
      {caption && <figcaption style={{ marginTop: 10, fontSize: 'var(--text-xs)', color: 'var(--text-muted)', lineHeight: 1.55 }}>{caption}</figcaption>}
    </figure>
  );
}

function SiteFooter() {
  return (
    <footer style={{ borderTop: '1px solid var(--border-subtle)', marginTop: 80, padding: 'var(--space-10) var(--page-pad-x) var(--space-14)' }}>
      <div className="jp-site-foot-inner">
        <div style={{ flex: 1 }}>
          <div style={{ fontFamily: 'var(--font-serif)', fontSize: 'var(--text-xl)', fontWeight: 500 }}>Jaeman&rsquo;s Pages</div>
          <p style={{ marginTop: 10, fontSize: 'var(--text-sm)', color: 'var(--text-muted)', maxWidth: '34ch', lineHeight: 1.65 }}>Full-stack and design engineering. Currently building infrastructure tools in Seoul.</p>
        </div>
        {[['Work', ['Realtime sync', 'Edge cache', 'Console']], ['Writing', ['Essays', 'Notes', 'RSS']], ['Elsewhere', ['GitHub', 'Are.na', 'Email']]].map(([h, links]) => (
          <div key={h} className="jp-site-foot-col">
            <div className="jp-sidenav-group" style={{ margin: '0 0 12px', padding: 0 }}>{h}</div>
            <div style={{ display: 'grid', gap: 9 }}>
              {links.map((l) => <a key={l} href="#" style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)' }}>{l}</a>)}
            </div>
          </div>
        ))}
      </div>
      <div className="jp-site-foot-legal" style={{ display: 'flex', color: 'var(--text-muted)' }}>
        <span>© 2026 Jaeman</span><span style={{ marginLeft: 'auto' }}>Built with the Pages design system</span>
      </div>
    </footer>
  );
}

Object.assign(window, { SiteHeader, Figure, SiteFooter });
