const { Card, Table, Badge, Button, Icon, IconButton, Tabs, Tag, Input, Tooltip } = window.JaemanSPagesDesignSystem_1cc71b;

function ServicesScreen({ onDeploy }) {
  const [tab, setTab] = React.useState('all');
  const [filter, setFilter] = React.useState('');
  const rows = window.SERVICES.filter((r) => (tab === 'all' || r.env === tab) && r.name.includes(filter));
  return (
    <>
      <PageHeader
        title="Services"
        meta={<><span>{rows.length} of {window.SERVICES.length} shown</span><span style={{ color: 'var(--text-faint)' }}>·</span><span>auto-deploy on push</span></>}
        actions={<><Button iconLeft={<Icon name="download" size={14} />}>Export</Button><Button variant="primary" iconLeft={<Icon name="plus" size={14} />} onClick={onDeploy}>New service</Button></>}
      />
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14, flexWrap: 'wrap' }}>
        <Tabs items={[{ value: 'all', label: 'All', count: 6 }, { value: 'production', label: 'Production', count: 5 }, { value: 'preview', label: 'Preview', count: 1 }]} value={tab} onChange={setTab} style={{ flex: 1 }} />
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14, flexWrap: 'wrap' }}>
        <span style={{ width: 240, maxWidth: '100%' }}><Input size="sm" placeholder="Filter services…" icon={<Icon name="search" size={13} />} value={filter} onChange={(e) => setFilter(e.target.value)} /></span>
        <Tag interactive selected>region: icn1</Tag>
        <Tag interactive>runtime: node 22</Tag>
        <Tag interactive>owner: jaeman</Tag>
        <span style={{ marginLeft: 'auto', display: 'flex', gap: 6 }}>
          <Tooltip content="Table density"><IconButton label="Density" variant="outline" size="sm"><Icon name="rows-3" size={14} /></IconButton></Tooltip>
          <Tooltip content="Columns"><IconButton label="Columns" variant="outline" size="sm"><Icon name="columns-3" size={14} /></IconButton></Tooltip>
        </span>
      </div>
      <Card>
        <div style={{ padding: 'var(--space-4) var(--space-2) var(--space-2)' }}>
          <Table
            columns={[
              { key: 'name', label: 'Service', width: 180, render: (r) => <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}><Icon name="box" size={14} />{r.name}</span> },
              { key: 'env', label: 'Environment', render: (r) => <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)' }}>{r.env}</span> },
              { key: 'status', label: 'Status', render: (r) => <Badge tone={window.TONE[r.status]} dot>{r.status}</Badge> },
              { key: 'req', label: 'Requests', numeric: true },
              { key: 'p95', label: 'p95', numeric: true },
              { key: 'dep', label: 'Deployed', numeric: true },
              { key: 'act', label: '', width: 40, render: () => <IconButton label="Actions" size="sm"><Icon name="ellipsis" size={14} /></IconButton> },
            ]}
            rows={rows}
            empty="No services match that filter."
          />
        </div>
      </Card>
    </>
  );
}

Object.assign(window, { ServicesScreen });
