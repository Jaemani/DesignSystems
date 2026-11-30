import * as React from 'react';

export interface ChartLegendItem {
  name: string;
  /** A --chart-N token. Defaults to --chart-1…5 in order — pass the same order as the chart's series. */
  color?: string;
  value?: number;
}

export interface ChartLegendProps extends React.HTMLAttributes<HTMLDivElement> {
  items: ChartLegendItem[];
  /** square for bars/areas/slices, line for line series. */
  shape?: 'square' | 'line';
  /** row above a plot; stack beside a donut. */
  layout?: 'row' | 'stack';
  format?: (v: number) => string;
}

/** The one legend. Above the plot for Chart, beside the ring for Donut. Omit for single-series charts. */
export declare function ChartLegend(props: ChartLegendProps): JSX.Element;
