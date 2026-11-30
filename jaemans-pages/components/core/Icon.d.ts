import * as React from 'react';

export interface IconProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Lucide icon name in kebab-case, e.g. "circle-check", "chevron-down". */
  name: string;
  /** Pixel box. 14 in dense chrome, 16 default, 18-20 for empty states. */
  size?: number;
  /** 1.5 is the brand weight. Do not go heavier. */
  strokeWidth?: number;
}

/** Wrapper around Lucide (CDN). The only sanctioned icon source in this system. */
export declare function Icon(props: IconProps): JSX.Element;
