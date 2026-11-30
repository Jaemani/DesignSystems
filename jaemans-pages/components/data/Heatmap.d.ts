import * as React from 'react';

export interface HeatmapProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Row-major values. Zero renders as surface-2, never as a gap. */
  rows: number[][];
  columns?: number;
  rowLabels?: string[];
  /** One hue. A --chart-N token; defaults to --chart-1. Five steps are mixed from it. */
  color?: string;
  /** Top of the scale. Defaults to the data max. */
  max?: number;
  format?: (v: number) => string;
  /** Less → More key under the grid. */
  scale?: boolean;
}

/** Intensity over two discrete axes — commits by day, errors by hour × service. Single hue, five steps. */
export declare function Heatmap(props: HeatmapProps): JSX.Element;
