import * as React from 'react';

export interface CollectionItem {
  id?: string | number;
  title: React.ReactNode;
  href?: string;
  /** Grouping key for the ledger rail and the plate corner — usually a year. */
  group?: string;
  /** Mono left column in ledger layout, e.g. "03 · 14". */
  date?: string;
  /** Category word: "Essay", "Note", "Web". */
  kind?: string;
  /** Right-hand mono column: read time, size, status word. */
  meta?: string;
  description?: string;
  status?: string;
  tone?: 'neutral' | 'success' | 'warning' | 'danger' | 'accent';
  image?: string;
  imageLabel?: string;
  ratio?: string;
  /** Deck layout only — chips and the call-to-action on the open top card. */
  tags?: string[];
  cta?: string;
  index?: string;
}

export interface CollectionProps extends React.HTMLAttributes<HTMLDivElement> {
  items: CollectionItem[];
  /** ledger = many scannable entries · plates = visual work · deck = few items with stories. */
  layout?: 'ledger' | 'plates' | 'deck';
  groupKey?: string;
  density?: 'default' | 'dense';
  columns?: number;
  /** Count line above the list; joined with middle dots. */
  meta?: React.ReactNode[];
}

/**
 * Every index page in the system — Projects, Notes, Lab, Archives, search results, changelogs.
 * @startingPoint section="Layout" subtitle="Index page in ledger, plates or deck layout" viewport="700x340"
 */
export declare function Collection(props: CollectionProps): JSX.Element;
