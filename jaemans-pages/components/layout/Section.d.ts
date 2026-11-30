import * as React from 'react';

export interface SectionProps extends Omit<React.HTMLAttributes<HTMLElement>, 'title'> {
  /** Mono ordinal shown before the title — "01", "02". Case studies and docs use it; dashboards do not. */
  index?: React.ReactNode;
  title?: React.ReactNode;
  lede?: React.ReactNode;
  actions?: React.ReactNode;
  size?: 'sm' | 'md' | 'lg';
  /** Hairline under the section head. */
  rule?: boolean;
  children?: React.ReactNode;
}

/** A titled block with the correct gap below it. Section spacing is a token, never a margin you choose. */
export declare function Section(props: SectionProps): JSX.Element;
