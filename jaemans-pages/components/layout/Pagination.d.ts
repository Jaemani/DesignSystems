import * as React from 'react';

export interface PaginationProps extends React.HTMLAttributes<HTMLElement> {
  /** Mono status line, e.g. "5 of 128". */
  status?: React.ReactNode;
  onMore?: () => void;
  moreLabel?: string;
  prev?: React.ReactNode;
  next?: React.ReactNode;
  align?: 'center' | 'split';
}

/** Load-more or prev/next below a Collection or Table. The system has no numbered page control. */
export declare function Pagination(props: PaginationProps): JSX.Element;
