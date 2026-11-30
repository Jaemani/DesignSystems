import * as React from 'react';

export interface PageHeaderProps extends Omit<React.HTMLAttributes<HTMLElement>, 'title'> {
  /** Mono micro-label above the title. Uppercase is applied by CSS — write it in sentence case. */
  eyebrow?: React.ReactNode;
  title: React.ReactNode;
  /** One sentence. Wrap a single word in <em> for the Editorial italic accent. */
  lede?: React.ReactNode;
  /** Metadata fragments; joined with the middle dot automatically. */
  meta?: React.ReactNode[];
  /** Right-aligned controls — Tabs, Button, search Input. */
  actions?: React.ReactNode;
  size?: 'sm' | 'md' | 'lg';
  /** Hairline under the header. Use on dashboard and docs pages, not on Editorial ones. */
  divider?: boolean;
}

/**
 * The first block on every page. Owns the eyebrow / title / lede / meta rhythm so no two pages drift.
 * @startingPoint section="Layout" subtitle="Page header with eyebrow, lede, meta and actions" viewport="700x260"
 */
export declare function PageHeader(props: PageHeaderProps): JSX.Element;
