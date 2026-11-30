const { StatCard, Card, Table, Badge, Button, Icon, IconButton, Tabs, Chart, PageHeader } = window.JaemanSPagesDesignSystem_1cc71b;

const SERIES = [34, 41, 38, 52, 47, 61, 55, 68, 59, 72, 64, 81, 74, 88, 79, 93, 84, 76, 90, 97, 88, 102, 94, 110];

function TrafficChart({ range }) {
  return (
    <div style={{ padding: 'var(--card-pad)' }}>
      <Chart type="bar" data={SERIES} height={132} color="var(--chart-1)"
        labels={range === '24h' ? ['00:00', 'now'] : range === '7d' ? ['Mon', 'Sun'] : ['1', '30']} />
    </div>
  );
}

const SERVICES = [
  { id: 1, name: 'api-gateway', env: 'production', status: 'Live', p95: '84ms', req: '1.9M', dep: '2m ago' },
  { id: 2, name: 'worker-pool', env: 'production', status: 'Live', p95: '126ms', req: '840K', dep: '14m ago' },
  { id: 3, name: 'edge-cache', env: 'preview', status: 'Building', p95: '—', req: '—', dep: '1h ago' },
  { id: 4, name: 'search-index', env: 'production', status: 'Live', p95: '212ms', req: '410K', dep: '3h ago' },
  { id: 5, name: 'image-proxy', env: 'production', status: 'Degraded', p95: '740ms', req: '260K', dep: '1d ago' },
  { id: 6, name: 'mail-relay', env: 'production', status: 'Live', p95: '96ms', req: '38K', dep: '2d ago' },
];
const TONE = { Live: 'success', Building: 'warning', Degraded: 'warning', Failed: 'danger' };

const ACTIVITY = [
  ['rocket', 'Deployed', 'api-gateway to production', '2m'],
  ['git-commit-horizontal', 'Pushed', '3 commits to main', '18m'],
  ['triangle-alert', 'Alerted', 'image-proxy p95 over budget', '52m'],
  ['pen-line', 'Published', '"Latency is a design material"', '4h'],
  ['user-plus', 'Invited', 'seo@jaeman.pages', '1d'],
];

function OverviewScreen({ onDeploy }) {
  const [range, setRange] = React.useState('24h');
  return (
    <>
      <PageHeader
        title="Overview"
        meta={<><span>6 services</span><span style={{ color: 'var(--text-faint)' }}>·</span><span>icn1 · Seoul</span><span style={{ color: 'var(--text-faint)' }}>·</span><span style={{ fontFamily: 'var(--font-mono)' }}>v2.4.0</span></>}
        actions={<><Button iconLeft={<Icon name="refresh-cw" size={14} />}>Refresh</Button><Button variant="primary" iconLeft={<Icon name="rocket" size={14} />} onClick={onDeploy}>Deploy</Button></>}
      />
      <div className="jp-cols" data-cols="4" style={{ marginBottom: 'var(--space-6)' }}>
        <StatCard label="Requests" value="4.2M" delta="+12%" trend="up" foot="vs. previous 24h" />
        <StatCard label="p95 latency" value="84" unit="ms" delta="−9%" trend="up" foot="budget 200ms" />
        <StatCard label="Error rate" value="0.02" unit="%" delta="+0.4%" trend="down" foot="12 errors / 4.2M" />
        <StatCard label="Build time" value="38" unit="s" delta="−4s" trend="up" foot="median, 7 days" />
      </div>
      <div className="jp-split" data-side="narrow" style={{ alignItems: 'start' }}>
        <div style={{ display: 'grid', gap: 12 }}>
          <Card title="Requests" action={<Tabs variant="pill" items={['24h', '7d', '30d']} value={range} onChange={setRange} />}>
            <div style={{ margin: 'calc(var(--card-pad) * -1)' }}><TrafficChart range={range} /></div>
          </Card>
          <Card title="Services" action={<IconButton label="Filter" size="sm"><Icon name="sliders-horizontal" size={14} /></IconButton>}>
            <div style={{ margin: 'calc(var(--card-pad) * -1)', padding: '4px var(--space-2) var(--space-2)' }}>
              <Table
                columns={[
                  { key: 'name', label: 'Service' },
                  { key: 'env', label: 'Environment', render: (r) => <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)' }}>{r.env}</span> },
                  { key: 'status', label: 'Status', render: (r) => <Badge tone={TONE[r.status]} dot>{r.status}</Badge> },
                  { key: 'req', label: 'Requests', numeric: true },
                  { key: 'p95', label: 'p95', numeric: true },
                  { key: 'dep', label: 'Deployed', numeric: true },
                ]}
                rows={SERVICES}
              />
            </div>
          </Card>
        </div>
        <Card title="Activity">
          <div style={{ display: 'grid', gap: 2, margin: 'calc(var(--space-2) * -1)' }}>
            {ACTIVITY.map(([icon, verb, what, when]) => (
              <div key={what} style={{ display: 'flex', gap: 10, alignItems: 'flex-start', padding: '9px 8px', borderRadius: 'var(--radius-sm)' }}>
                <span style={{ color: 'var(--text-faint)', marginTop: 1 }}><Icon name={icon} size={14} /></span>
                <div style={{ flex: 1, fontSize: 'var(--text-sm)', lineHeight: 1.45 }}>
                  <span style={{ color: 'var(--text-primary)' }}>{verb}</span>{' '}
                  <span style={{ color: 'var(--text-muted)' }}>{what}</span>
                </div>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-2xs)', color: 'var(--text-muted)' }}>{when}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </>
  );
}

Object.assign(window, { OverviewScreen, SERVICES, TONE });
