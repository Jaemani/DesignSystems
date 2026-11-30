const { Icon, IconButton, Tooltip, Kbd, SideNav, Breadcrumb, Input, Badge } = window.JaemanSPagesDesignSystem_1cc71b;

function Wordmark() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 9, fontSize: 'var(--text-md)', fontWeight: 500, letterSpacing: '-.03em' }}>
      <span style={{ width: 22, height: 22, display: 'grid', placeItems: 'center', border: '1px solid var(--accent-border)', borderRadius: 'var(--radius-sm)', color: 'var(--accent-text)', fontSize: 'var(--text-2xs)' }}>J</span>
      <span>Jaeman<span style={{ color: 'var(--accent-text)' }}>.</span>Pages</span>
    </div>
  );
}

function TopBar({ crumbs, theme, onTheme, onCommand }) {
  return (
    <header className="jp-topbar">
      <span className="jp-topbar-crumbs"><Breadcrumb items={crumbs} /></span>
      <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 8 }}>
        <button className="jp-input jp-topbar-search" onClick={onCommand} style={{ cursor: 'pointer', color: 'var(--text-faint)', justifyContent: 'flex-start', height: 30 }}>{/* jp-allow faint-text — search placeholder */}
          <Icon name="search" size={14} /> Search
          <span style={{ marginLeft: 'auto', display: 'flex', gap: 3 }}><Kbd>⌘</Kbd><Kbd>K</Kbd></span>
        </button>
        <Tooltip content={theme === 'dark' ? 'Light theme' : 'Dark theme'} side="bottom">
          <IconButton label="Theme" onClick={onTheme}><Icon name={theme === 'dark' ? 'sun' : 'moon'} size={15} /></IconButton>
        </Tooltip>
        <Tooltip content="Notifications" side="bottom"><IconButton label="Notifications"><Icon name="bell" size={15} /></IconButton></Tooltip>
        <span style={{ width: 26, height: 26, borderRadius: 'var(--radius-sm)', background: 'var(--accent-quiet)', color: 'var(--accent-text)', display: 'grid', placeItems: 'center', fontSize: 'var(--text-2xs)', fontFamily: 'var(--font-mono)', marginLeft: 4 }}>JM</span>
      </div>
    </header>
  );
}

function Sidebar({ view, onView }) {
  const ic = (n) => <Icon name={n} size={15} />;
  return (
    <aside className="jp-app-rail">
      <div style={{ padding: '4px 8px 18px' }}><Wordmark /></div>
      <SideNav
        value={view}
        onChange={onView}
        sections={[
          { label: 'Workspace', items: [
            { value: 'overview', label: 'Overview', icon: ic('layout-grid') },
            { value: 'services', label: 'Services', icon: ic('boxes'), trailing: '6' },
            { value: 'deployments', label: 'Deployments', icon: ic('git-branch') },
            { value: 'logs', label: 'Logs', icon: ic('scroll-text') },
          ] },
          { label: 'Content', items: [
            { value: 'writing', label: 'Writing', icon: ic('pen-line'), trailing: '128' },
            { value: 'projects', label: 'Projects', icon: ic('folder-open') },
          ] },
          { label: 'Account', items: [
            { value: 'settings', label: 'Settings', icon: ic('settings') },
          ] },
        ]}
      />
      <div style={{ marginTop: 'auto', padding: '12px 10px 4px', borderTop: '1px solid var(--border-subtle)', display: 'flex', alignItems: 'center', gap: 8 }}>
        <Badge tone="success" dot>All systems</Badge>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-2xs)', color: 'var(--text-muted)', marginLeft: 'auto' }}>icn1</span>
      </div>
    </aside>
  );
}

function PageHeader({ title, meta, actions }) {
  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: 16, marginBottom: 'var(--space-6)', flexWrap: 'wrap' }}>
      <div>
        <h1 style={{ fontSize: 'var(--text-2xl)' }}>{title}</h1>
        {meta && <div style={{ marginTop: 7, display: 'flex', gap: 14, alignItems: 'center', flexWrap: 'wrap', fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>{meta}</div>}
      </div>
      <div style={{ marginLeft: 'auto', display: 'flex', gap: 8 }}>{actions}</div>
    </div>
  );
}

function CommandPalette({ open, onClose }) {
  const { Icon: I } = window.JaemanSPagesDesignSystem_1cc71b;
  if (!open) return null;
  const items = [
    ['Deploy edge-cache', 'rocket', '⌘⇧D'], ['Open logs', 'scroll-text', 'L'],
    ['New project', 'plus', 'N'], ['Toggle theme', 'sun', '⌘⇧T'], ['Invite teammate', 'user-plus', ''],
  ];
  return (
    <div className="jp-overlay" style={{ alignItems: 'flex-start', paddingTop: 120 }} onClick={onClose}>
      <div className="jp-dialog" style={{ maxWidth: 520 }} onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '13px 16px', borderBottom: '1px solid var(--border-subtle)' }}>
          <I name="search" size={15} />
          <input autoFocus placeholder="Type a command or search…" style={{ flex: 1, border: 0, background: 'none', outline: 'none', fontSize: 'var(--text-base)', color: 'var(--text-primary)' }} />
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-2xs)', color: 'var(--text-muted)' }}>esc</span>
        </div>
        <div style={{ padding: 8 }}>
          {items.map(([label, icon, key]) => (
            <div key={label} className="jp-navitem" style={{ height: 34 }}>
              <I name={icon} size={15} /><span>{label}</span>
              {key && <span className="jp-navitem-trail">{key}</span>}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { Wordmark, TopBar, Sidebar, PageHeader, CommandPalette });
