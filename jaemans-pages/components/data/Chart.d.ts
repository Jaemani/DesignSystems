import * as React from 'react';

export interface ChartSeries {
  name: string;
  values: number[];
  /** A --chart-N token. Defaults to --chart-1…5 in series order. */
  color?: string;
}

export interface ChartProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Single series: plain numbers, or objects with a `value` key. Ignored when `series` is set. */
  data?: Array<number | { value: number; label?: string }>;
  /** Multi-series. Five at most — group the rest as "Other" (see guidelines/charts.md). */
  series?: ChartSeries[];
  /** line = trend · area = volume over time · bar = discrete buckets (grouped when multi-series) · stacked = parts of a total · sparkline = inline, chrome-free. */
  type?: 'line' | 'area' | 'bar' | 'stacked' | 'sparkline';
  /** Height in px. Sparklines ~28; cards ~160. */
  height?: number;
  /** One label per point. The axis prints first and last only; the hover readout uses all of them. */
  labels?: string[];
  /** Single-series colour. A --chart-N token, never a raw colour. */
  color?: string;
  /** Gradient under a single line. Ignored for multi-series lines — overlaid fills muddy. */
  fill?: boolean;
  grid?: boolean;
  showAxis?: boolean;
  /** Formats values in the hover readout. */
  format?: (v: number) => string;
}

/** Time-series and bucket charts. Flat SVG, hairline grid, one hover readout, legend via ChartLegend. */
export declare function Chart(props: ChartProps): JSX.Element;
