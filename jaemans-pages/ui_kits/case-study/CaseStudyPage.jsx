const { Tag, Badge, Button, Icon, Table, Card } = window.JaemanSPagesDesignSystem_1cc71b;

function MetaRow() {
  const items = [['Role', 'Design & engineering'], ['Year', '2025 — 2026'], ['Stack', 'TypeScript · Rust · Postgres'], ['Team', 'Three people']];
  return (
    <div className="jp-cols" data-cols="4" data-gap="lg" style={{ padding: '24px 0', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
      {items.map(([k, v]) => (
        <div key={k}>
          <div className="jp-sidenav-group" style={{ margin: '0 0 8px', padding: 0 }}>{k}</div>
          <div style={{ fontSize: 'var(--text-sm)', color: 'var(--text-primary)' }}>{v}</div>
        </div>
      ))}
    </div>
  );
}

function Section({ n, title, children }) {
  return (
    <section className="jp-cs-section">
      <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-2xs)', color: 'var(--accent-text)', paddingTop: 6 }}>{n}</div>
      <div>
        <h2 style={{ fontSize: 'var(--text-2xl)', marginBottom: 16 }}>{title}</h2>
        {children}
      </div>
    </section>
  );
}

function P({ children }) {
  return <p style={{ fontSize: 'var(--text-md)', lineHeight: 1.75, color: 'var(--text-secondary)', maxWidth: '60ch', marginBottom: 18 }}>{children}</p>;
}

function CaseStudyPage() {
  return (
    <main style={{ maxWidth: 1080, margin: '0 auto', padding: 'var(--page-pad-y) var(--page-pad-x) 0' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 22, flexWrap: 'wrap' }}>
        <span className="jp-sidenav-group" style={{ margin: 0, padding: 0 }}>Case study</span>
        <span style={{ color: 'var(--text-faint)' }}>—</span>
        <span style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>Infrastructure</span>
        <Badge variant="outline" style={{ marginLeft: 'auto' }}>Shipped</Badge>
      </div>

      <h1 style={{ fontSize: 'var(--text-5xl)', lineHeight: 1.05, maxWidth: '18ch' }}>
        A sync engine that never asks you to <em style={{ fontWeight: 400, color: 'var(--accent-text)' }}>wait</em>
      </h1>
      <p style={{ marginTop: 20, fontSize: 'var(--text-lg)', lineHeight: 1.6, color: 'var(--text-secondary)', maxWidth: '52ch' }}>
        Conflict-free replicated state across web, mobile and CLI clients — designed so the interface never shows a spinner it could have avoided.
      </p>
      <div style={{ display: 'flex', gap: 8, margin: '26px 0 36px', flexWrap: 'wrap', alignItems: 'center' }}>
        <Tag>Distributed systems</Tag><Tag>Design engineering</Tag><Tag>Developer tools</Tag>
        <Button variant="link" style={{ marginLeft: 'auto' }} iconRight={<Icon name="arrow-up-right" size={14} />}>Live product</Button>
      </div>

      <Figure ratio="16 / 7" label="Hero · 16:7" caption="Drop the product shot here — full-bleed within the 1080px measure, no rounded corners in Editorial mode." />
      <div style={{ height: 40 }} />
      <MetaRow />

      <Section n="01" title="The problem">
        <P>Every collaborative tool eventually meets the same wall: two people edit the same thing at the same time, and one of them loses. The usual answer is a lock, a spinner, or a merge dialog — three ways of telling a person that the system's convenience matters more than theirs.</P>
        <P>We started from the opposite constraint. Writes are local and instant; reconciliation is the system's problem, not the user's. That decision shaped the schema, the transport and — most visibly — the interface.</P>
      </Section>

      <Section n="02" title="What we built">
        <P>A CRDT core in Rust, a thin TypeScript client, and a console for watching replication in real time. The interface work was mostly subtraction: removing every state that existed only because the backend needed a moment.</P>
        <div className="jp-cols" data-cols="2" style={{ margin: '28px 0' }}>
          <Figure ratio="4 / 3" label="Detail · 4:3" />
          <Figure ratio="4 / 3" label="Detail · 4:3" />
        </div>
        <blockquote style={{ margin: '32px 0', paddingLeft: 24, borderLeft: '2px solid var(--accent)', fontFamily: 'var(--font-serif)', fontSize: 'var(--text-2xl)', fontWeight: 400, lineHeight: 1.4, color: 'var(--text-primary)', maxWidth: '26ch' }}>
          Treat the loading state as a first-class screen, not an apology.
        </blockquote>
        <P>The console became the reference implementation of the Console mode in this design system: dense tables, mono numerals, a single accent reserved for state.</P>
      </Section>

      <Section n="03" title="Results">
        <div className="jp-cs-results">
          {[['p95 sync', '84ms', 'down from 1.4s'], ['Conflicts surfaced', '0', 'across 4M writes'], ['Client bundle', '19kb', 'gzipped']].map(([k, v, d], i) => (
            <div key={k} style={{ padding: '20px 22px' }}>
              <div className="jp-sidenav-group" style={{ margin: '0 0 10px', padding: 0 }}>{k}</div>
              <div style={{ fontFamily: 'var(--font-serif)', fontSize: 'var(--text-3xl)', fontWeight: 500, letterSpacing: '-.015em' }}>{v}</div>
              <div style={{ marginTop: 6, fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>{d}</div>
            </div>
          ))}
        </div>
        <P>Shipped to production in March 2026. The engine now backs three internal products and the public API.</P>
      </Section>

      <nav style={{ display: 'flex', gap: 16, marginTop: 72, paddingTop: 28, borderTop: '1px solid var(--border)', flexWrap: 'wrap' }}>
        <a href="#" style={{ flex: 1, display: 'block' }}>
          <div className="jp-sidenav-group" style={{ margin: '0 0 8px', padding: 0 }}>Previous</div>
          <div style={{ fontFamily: 'var(--font-serif)', fontSize: 'var(--text-xl)', color: 'var(--text-primary)' }}>Edge cache rewrite</div>
        </a>
        <a href="#" style={{ flex: 1, display: 'block', textAlign: 'right' }}>
          <div className="jp-sidenav-group" style={{ margin: '0 0 8px', padding: 0 }}>Next</div>
          <div style={{ fontFamily: 'var(--font-serif)', fontSize: 'var(--text-xl)', color: 'var(--text-primary)' }}>The deployment console</div>
        </a>
      </nav>
    </main>
  );
}

Object.assign(window, { CaseStudyPage });
