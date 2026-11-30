const { Card, Field, Input, Select, Checkbox, Radio, Switch, Button, Icon, Callout, Badge, Tabs } = window.JaemanSPagesDesignSystem_1cc71b;

function Row({ label, hint, children }) {
  return (
    <div className="jp-setting-row" style={{ padding: 'var(--space-5) 0', borderTop: '1px solid var(--border-subtle)' }}>
      <div>
        <div style={{ fontSize: 'var(--text-sm)', fontWeight: 500 }}>{label}</div>
        {hint && <div style={{ marginTop: 5, fontSize: 'var(--text-xs)', color: 'var(--text-muted)', lineHeight: 1.55 }}>{hint}</div>}
      </div>
      <div style={{ maxWidth: 420 }}>{children}</div>
    </div>
  );
}

function SettingsScreen({ onSaved }) {
  const [tab, setTab] = React.useState('general');
  return (
    <>
      <PageHeader
        title="Settings"
        meta={<><span>edge-cache</span><span style={{ color: 'var(--text-faint)' }}>·</span><Badge variant="outline">preview</Badge></>}
        actions={<><Button>Discard</Button><Button variant="primary" onClick={onSaved}>Save changes</Button></>}
      />
      <Tabs items={[{ value: 'general', label: 'General' }, { value: 'domains', label: 'Domains' }, { value: 'env', label: 'Environment' }, { value: 'access', label: 'Access' }]} value={tab} onChange={setTab} style={{ marginBottom: 'var(--space-6)' }} />
      <Card pad style={{ maxWidth: 860 }}>
        <div style={{ paddingBottom: 'var(--space-2)' }}>
          <div style={{ fontSize: 'var(--text-md)', fontWeight: 500, letterSpacing: '-.01em' }}>General</div>
          <div style={{ marginTop: 5, fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>Applies to every environment of this service.</div>
        </div>
        <Row label="Service name" hint="Lowercase, hyphens, no spaces.">
          <Input defaultValue="edge-cache" />
        </Row>
        <Row label="Region" hint="Where instances run. Moving regions triggers a full redeploy.">
          <Select options={['icn1 · Seoul', 'sfo1 · San Francisco', 'fra1 · Frankfurt']} defaultValue="icn1 · Seoul" />
        </Row>
        <Row label="Deploy trigger">
          <Radio name="trg" label="Every push to main" description="Builds start within 10 seconds." defaultChecked />
          <div style={{ height: 10 }} />
          <Radio name="trg" label="Manual only" />
        </Row>
        <Row label="Protection" hint="Guards for anything that reaches production traffic.">
          <Checkbox label="Require review before promote" defaultChecked />
          <div style={{ height: 10 }} />
          <Checkbox label="Block deploys with failing checks" description="Type errors, tests and lint all count." defaultChecked />
        </Row>
        <Row label="Notifications">
          <Switch label="Email me on failed builds" defaultChecked />
          <div style={{ height: 10 }} />
          <Switch label="Weekly performance digest" />
        </Row>
        <Row label="Danger zone" hint="These actions cannot be undone.">
          <Callout tone="danger" icon={<Icon name="triangle-alert" size={16} />} title="Delete this service">
            Removes the service, its 3 environments and 128 deployments.
            <div style={{ marginTop: 12 }}><Button variant="danger" size="sm">Delete edge-cache</Button></div>
          </Callout>
        </Row>
      </Card>
    </>
  );
}

Object.assign(window, { SettingsScreen });
