import * as React from 'react';

export interface EmptyStateProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Lucide icon name. */
  icon?: string;
  /** States what is missing — never "Nothing here!". */
  title: React.ReactNode;
  /** One sentence naming the next action. */
  children?: React.ReactNode;
  actions?: React.ReactNode;
  variant?: 'solid' | 'bare';
}

/** The empty, zero-result and error state for any container. */
export declare function EmptyState(props: EmptyStateProps): JSX.Element;
