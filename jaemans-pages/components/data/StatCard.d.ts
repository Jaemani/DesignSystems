import * as React from 'react';

/**
 * Single headline metric for dashboard headers.
 */
export interface StatCardProps extends React.HTMLAttributes<HTMLDivElement> {
  label: React.ReactNode;
  value: React.ReactNode;
  /** Rendered smaller and muted next to the value: "ms", "%". */
  unit?: React.ReactNode;
  /** Signed change, e.g. "+12%". Colour comes from trend, not from the sign. */
  delta?: React.ReactNode;
  /** up = good (green), down = bad (red). Invert deliberately for metrics where lower is better. */
  trend?: 'up' | 'down' | 'flat';
  foot?: React.ReactNode;
}

/** Single headline metric for dashboard headers. */
export declare function StatCard(props: StatCardProps): JSX.Element;
