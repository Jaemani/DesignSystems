import * as React from 'react';

export interface TableColumn {
  key: string;
  label: React.ReactNode;
  /** Right-aligns and switches to tabular mono. */
  numeric?: boolean;
  width?: number | string;
  render?: (row: any) => React.ReactNode;
}

/**
 * Dense record list with status badges and numeric columns.
 * @startingPoint section="Dashboard" subtitle="Services table with badges" viewport="700x360"
 */
export interface TableProps extends React.TableHTMLAttributes<HTMLTableElement> {
  columns?: TableColumn[];
  rows?: any[];
  density?: 'compact' | 'comfortable';
  /** Message shown when rows is empty. */
  empty?: React.ReactNode;
}

/** Dense record list. Hairline rules, mono uppercase headers, no vertical borders. */
export declare function Table(props: TableProps): JSX.Element;
