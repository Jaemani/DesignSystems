import * as React from 'react';

export interface ScatterSeries {
  name: string;
  points: Array<{ x: number; y: number; label?: string }>;
  color?: string;
}

export interface ScatterProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Up to five series; one is the common case. */
  series: ScatterSeries[];
  height?: number;
  /** Axis names, printed as mono labels under the plot with direction arrows. */
  xLabel?: string;
  yLabel?: string;
  format?: (v: number) => string;
}

/** Two measures per item — latency vs payload, cost vs usage. Not for time (use Chart). */
export declare function Scatter(props: ScatterProps): JSX.Element;
