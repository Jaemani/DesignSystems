import * as React from 'react';

export interface TabItem { value: string; label: React.ReactNode; count?: number }

export interface TabsProps extends React.HTMLAttributes<HTMLDivElement> {
  items?: Array<string | TabItem>;
  /** Controlled value; omit to let the component track its own. */
  value?: string;
  onChange?: (value: string) => void;
  /** underline = page-level sections. pill = a filter inside a card. */
  variant?: 'underline' | 'pill';
}

/** Switches between sibling views without changing context. */
export declare function Tabs(props: TabsProps): JSX.Element;
