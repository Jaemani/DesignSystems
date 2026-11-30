import * as React from 'react';

export interface DonutProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Parts of one whole. Five slices at most; group the tail as "Other". */
  data: Array<{ name: string; value: number; color?: string }>;
  /** Outer diameter, px. 96–160. */
  size?: number;
  /** Ring width, px. Keep it around size/9 — a thick ring reads as a pie. */
  thickness?: number;
  /** Centre number. Defaults to the sum. */
  total?: number;
  centerLabel?: string;
  format?: (v: number) => string;
  /** Stacked legend with values beside the ring. */
  legend?: boolean;
}

/** Share of a whole — storage by type, traffic by region. Never for change over time (use Chart). */
export declare function Donut(props: DonutProps): JSX.Element;
