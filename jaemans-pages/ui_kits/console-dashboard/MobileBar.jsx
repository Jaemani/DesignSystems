const { Icon } = window.JaemanSPagesDesignSystem_1cc71b;

/* Below 720px the sidebar rail is hidden by .jp-app-shell, so navigation has to come
   from somewhere. This is the .jp-mobilebar pattern the system documents: four
   destinations, 44px targets, safe-area padding handled by the class. */
const ITEMS = [
  { view: 'overview', label: 'Overview', icon: 'layout-dashboard' },
  { view: 'services', label: 'Services', icon: 'box' },
  { view: 'deployments', label: 'Deploys', icon: 'git-branch' },
  { view: 'settings', label: 'Settings', icon: 'settings' },
];

function MobileBar({ view, onView }) {
  return (
    <nav className="jp-mobilebar" aria-label="Sections">
      <div className="jp-mobilebar-inner">
        {ITEMS.map((it) => (
          <a key={it.view} href="#" aria-current={view === it.view ? 'page' : undefined}
            onClick={(e) => { e.preventDefault(); onView(it.view); }}>
            <Icon name={it.icon} size={17} />
            {it.label}
          </a>
        ))}
      </div>
    </nav>
  );
}

Object.assign(window, { MobileBar });
