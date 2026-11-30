import * as React from 'react';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  tone?: 'neutral' | 'accent' | 'success' | 'warning' | 'danger';
  variant?: 'solid' | 'outline';
  /** Leading status dot — use for live/system state, not for categories. */
  dot?: boolean;
  children?: React.ReactNode;
}

/** Uppercase mono micro-label for state: Live, Draft, Failed, Beta. */
export declare function Badge(props: BadgeProps): JSX.Element;
