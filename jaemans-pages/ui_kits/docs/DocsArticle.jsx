const { Callout, Icon, Table, Tabs, Button, Badge, Card, Breadcrumb, Kbd } = window.JaemanSPagesDesignSystem_1cc71b;

const TOKENS = [
  { id: 1, token: '--canvas', dark: '#0E1621', light: '#F4F7F9', use: 'Page background' },
  { id: 2, token: '--surface-1', dark: '#16212E', light: '#FFFFFF', use: 'Cards, panels' },
  { id: 3, token: '--surface-3', dark: '#121C28', light: '#F4F7F9', use: 'Inputs, wells' },
  { id: 4, token: '--border', dark: '11% white', light: '12% navy', use: 'Controls, dividers' },
  { id: 5, token: '--accent', dark: '#5497B1', light: '#2C6C86', use: 'Interactive, one per view' },
];

function CodeBlock({ tab, onTab }) {
  return (
    <div style={{ border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-card)', overflow: 'hidden', background: 'var(--code-bg)' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 10px 8px 14px', borderBottom: '1px solid var(--border-subtle)', flexWrap: 'wrap' }}>
        <Tabs variant="pill" items={['CSS', 'React']} value={tab} onChange={onTab} />
        <span style={{ marginLeft: 'auto', fontFamily: 'var(--font-mono)', fontSize: 'var(--text-2xs)', color: 'var(--text-muted)' }}>styles.css</span>
        <Button variant="ghost" size="sm" iconLeft={<Icon name="copy" size={13} />}>Copy</Button>
      </div>
      <pre style={{ borderRadius: 0, fontSize: 'var(--text-xs)', padding: '14px 16px' }}>{tab === 'CSS'
        ? '@import url("./tokens/semantic.css");\n\n.panel {\n  background: var(--surface-1);\n  border: 1px solid var(--border-subtle);\n  border-radius: var(--radius-card);\n  box-shadow: var(--shadow-1);\n}'
        : 'import { Card, Button } from "@jaeman/pages";\n\nexport function Panel() {\n  return (\n    <Card title="Deployments">\n      <Button variant="primary">Deploy</Button>\n    </Card>\n  );\n}'}</pre>
    </div>
  );
}

function DocsArticle() {
  const [tab, setTab] = React.useState('CSS');
  return (
    <article style={{ flex: 1, minWidth: 0, maxWidth: 720, padding: 'var(--page-pad-y) var(--page-pad-x) 80px' }}>
      <Breadcrumb items={[{ label: 'Docs', href: '#' }, { label: 'Getting started', href: '#' }, { label: 'Design tokens' }]} />
      <h1 style={{ fontSize: 'var(--text-3xl)', margin: '16px 0 12px' }}>Design tokens</h1>
      <p style={{ fontSize: 'var(--text-md)', lineHeight: 1.7, color: 'var(--text-secondary)' }}>
        Every colour, size and duration in the system is a CSS custom property. Components read tokens; they never hold values. Change the token and every surface follows — that is the whole contract.
      </p>
      <div style={{ display: 'flex', gap: 8, margin: '20px 0 28px', flexWrap: 'wrap', alignItems: 'center' }}>
        <Badge variant="outline">v2.4.0</Badge><Badge tone="accent">Stable</Badge>
        <span style={{ marginLeft: 'auto', fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>Updated 3 days ago · 4 min read</span>
      </div>

      <h2 style={{ fontSize: 'var(--text-xl)', margin: '0 0 12px' }}>Installation</h2>
      <p style={{ fontSize: 'var(--text-md)', lineHeight: 1.7, color: 'var(--text-secondary)', marginBottom: 18 }}>
        Link the single stylesheet. It imports the token files and the component layer in the right order.
      </p>
      <CodeBlock tab={tab} onTab={setTab} />

      <Callout icon={<Icon name="info" size={16} />} title="Import order matters" style={{ margin: '22px 0' }}>
        Tokens must load before the component layer, otherwise every <code>var()</code> falls back to its initial value.
      </Callout>

      <h2 style={{ fontSize: 'var(--text-xl)', margin: '32px 0 12px' }}>Core surface tokens</h2>
      <p style={{ fontSize: 'var(--text-md)', lineHeight: 1.7, color: 'var(--text-secondary)', marginBottom: 16 }}>
        Five tokens cover most layouts. Reach for the raw palette only when you are defining a new semantic alias.
      </p>
      <Card>
        <div style={{ padding: 'var(--space-4) var(--space-2) var(--space-2)' }}>
          <Table
            columns={[
              { key: 'token', label: 'Token', render: (r) => <code style={{ fontSize: 'var(--text-xs)' }}>{r.token}</code> },
              { key: 'dark', label: 'Dark', render: (r) => <span style={{ display: 'flex', alignItems: 'center', gap: 7, fontFamily: 'var(--font-mono)', fontSize: 'var(--text-2xs)' }}><i style={{ width: 11, height: 11, borderRadius: 'var(--radius-chip)', background: r.dark.startsWith('#') ? r.dark : 'var(--border-strong)', border: '1px solid var(--border)' }} />{r.dark}</span> },
              { key: 'light', label: 'Light', render: (r) => <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-2xs)' }}>{r.light}</span> },
              { key: 'use', label: 'Use for' },
            ]}
            rows={TOKENS}
          />
        </div>
      </Card>

      <Callout tone="warning" icon={<Icon name="triangle-alert" size={16} />} title="Do not hard-code hex values" style={{ margin: '22px 0' }}>
        A literal colour breaks the light theme and both density modes at once. If a value is missing, add a token rather than an exception.
      </Callout>

      <h2 style={{ fontSize: 'var(--text-xl)', margin: '32px 0 12px' }}>Switching theme and mode</h2>
      <p style={{ fontSize: 'var(--text-md)', lineHeight: 1.7, color: 'var(--text-secondary)', marginBottom: 16 }}>
        Two attributes control everything: <code>data-theme</code> for light and dark, <code>data-mode</code> for Console and Editorial. They compose, and either can be set on any container — not just the root.
      </p>
      <pre style={{ fontSize: 'var(--text-xs)' }}>{'<html data-theme="light">\n  <article data-mode="editorial"> … </article>\n</html>'}</pre>

      <div style={{ display: 'flex', gap: 12, marginTop: 40, paddingTop: 22, borderTop: '1px solid var(--border-subtle)', flexWrap: 'wrap' }}>
        <Button iconLeft={<Icon name="arrow-left" size={14} />}>Installation</Button>
        <Button style={{ marginLeft: 'auto' }} iconRight={<Icon name="arrow-right" size={14} />}>Themes & modes</Button>
      </div>
    </article>
  );
}

Object.assign(window, { DocsArticle });
