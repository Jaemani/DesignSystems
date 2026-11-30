import * as React from 'react';

export interface SkeletonProps extends React.HTMLAttributes<HTMLElement> {
  /** line = one bar · text = a paragraph of bars · block = a media or card area · circle = avatar. */
  variant?: 'line' | 'text' | 'block' | 'circle';
  width?: number | string;
  height?: number | string;
  /** With variant="text", how many bars. The last is short. */
  lines?: number;
}

/** The loading state for content that is arriving. Never a spinner. */
export declare function Skeleton(props: SkeletonProps): JSX.Element;
