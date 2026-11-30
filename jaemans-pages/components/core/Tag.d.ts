import * as React from 'react';

export interface TagProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Filter chips: reflects the active filter. */
  selected?: boolean;
  interactive?: boolean;
  /** Renders a dismiss affordance. */
  onRemove?: (e: React.MouseEvent) => void;
  children?: React.ReactNode;
}

/** Sentence-case chip for human labels: topics, technologies, filters. */
export declare function Tag(props: TagProps): JSX.Element;
